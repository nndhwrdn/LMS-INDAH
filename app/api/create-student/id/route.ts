
import { NextResponse } from "next/server";
import { connectDB } from "../../../../lib/mongodb";

import Tugas from "../../../../models/Tugas";
import PengumpulanTugas from "../../../../models/PengumpulanTugas";
import jwt from "jsonwebtoken";
import fs from "fs/promises";
import path from "path";
import crypto from "crypto";

export const runtime = "nodejs";

async function getSiswa(request: Request) {
  const cookie = request.headers.get("cookie") || "";
  const token = cookie
    .split("; ")
    .find((item) => item.startsWith("token="))
    ?.split("=")[1];

  if (!token || !process.env.JWT_SECRET) return null;

  try {
    const decoded = jwt.verify(
      token,
      process.env.JWT_SECRET
    ) as { id?: string; userId?: string; role?: string };

    if (decoded.role !== "MURID") return null;

    return decoded.id || decoded.userId || null;
  } catch {
    return null;
  }
}

// READ: DAFTAR TUGAS DAN STATUS PENGUMPULAN
export async function GET(request: Request) {
  try {
    const siswaId = await getSiswa(request);

    if (!siswaId) {
      return NextResponse.json(
        { message: "Akses ditolak" },
        { status: 401 }
      );
    }

    await connectDB();

    const tugas = await Tugas.find({
      status: "AKTIF",
    })
      .select("-guruId -__v")
      .sort({ deadline: 1 })
      .lean();

    const pengumpulan = await PengumpulanTugas.find({
      siswaId,
    })
      .select("tugasId namaFile catatan waktuPengumpulan status")
      .lean();

    const hasil = tugas.map((item) => {
      const bukti = pengumpulan.find(
        (p) => p.tugasId.toString() === item._id.toString()
      );

      return {
        ...item,
        pengumpulan: bukti || null,
      };
    });

    return NextResponse.json({ tugas: hasil });
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      { message: "Gagal mengambil tugas" },
      { status: 500 }
    );
  }
}

// CREATE: UPLOAD TUGAS
export async function POST(request: Request) {
  let savedPath = "";

  try {
    const siswaId = await getSiswa(request);

    if (!siswaId) {
      return NextResponse.json(
        { message: "Akses ditolak" },
        { status: 401 }
      );
    }

    const formData = await request.formData();

    const tugasId = formData.get("tugasId")?.toString();
    const catatan = formData.get("catatan")?.toString() || "";
    const file = formData.get("file");

    if (!tugasId || !(file instanceof File) || file.size === 0) {
      return NextResponse.json(
        { message: "Tugas dan file wajib dipilih" },
        { status: 400 }
      );
    }

    const allowedExtensions = [
      ".pdf", ".doc", ".docx", ".pptx", ".ppt", ".zip"
    ];

    const extension = path.extname(file.name).toLowerCase();

    if (!allowedExtensions.includes(extension)) {
      return NextResponse.json(
        { message: "Format file tidak diizinkan" },
        { status: 400 }
      );
    }

    if (file.size > 10 * 1024 * 1024) {
      return NextResponse.json(
        { message: "Ukuran file maksimal 10 MB" },
        { status: 400 }
      );
    }

    await connectDB();

    const tugas = await Tugas.findOne({
      _id: tugasId,
      status: "AKTIF",
    });

    if (!tugas) {
      return NextResponse.json(
        { message: "Tugas tidak ditemukan atau sudah ditutup" },
        { status: 404 }
      );
    }

    if (new Date() > new Date(tugas.deadline)) {
      return NextResponse.json(
        { message: "Deadline pengumpulan sudah lewat" },
        { status: 400 }
      );
    }

    const existing = await PengumpulanTugas.findOne({
      tugasId,
      siswaId,
    });

    if (existing) {
      return NextResponse.json(
        { message: "Tugas sudah dikumpulkan. Gunakan fitur edit." },
        { status: 409 }
      );
    }

    const folder = path.join(process.cwd(), "storage", "tugas");
    await fs.mkdir(folder, { recursive: true });

    const safeName = crypto.randomUUID() + extension;
    savedPath = path.join(folder, safeName);

    const buffer = Buffer.from(await file.arrayBuffer());
    await fs.writeFile(savedPath, buffer);

    const waktu = new Date();

    const hasil = await PengumpulanTugas.create({
      tugasId,
      siswaId,
      fileJawaban: safeName,
      namaFile: file.name,
      catatan,
      waktuPengumpulan: waktu,
      status:
        waktu > new Date(tugas.deadline)
          ? "TERLAMBAT"
          : "TERKIRIM",
    });

    return NextResponse.json(
      {
        message: "Tugas berhasil dikumpulkan",
        pengumpulan: {
          id: hasil._id,
          namaFile: hasil.namaFile,
          waktuPengumpulan: hasil.waktuPengumpulan,
          status: hasil.status,
        },
      },
      { status: 201 }
    );
  } catch (error) {
    if (savedPath) {
      await fs.unlink(savedPath).catch(() => {});
    }

    console.error(error);

    return NextResponse.json(
      { message: "Gagal mengumpulkan tugas" },
      { status: 500 }
    );
  }
}
