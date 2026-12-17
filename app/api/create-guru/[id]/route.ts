import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "../../../../lib/mongodb";
import Tugas from "../../../../models/Tugas";
import jwt from "jsonwebtoken";

async function getGuru(request: NextRequest) {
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

    if (decoded.role !== "GURU") return null;

    return decoded.id || decoded.userId || null;
  } catch {
    return null;
  }
}

type Context = {
  params: Promise<{
    id: string;
  }>;
};

// UPDATE TUGAS
export async function PUT(
  request: NextRequest,
  context: Context
) {
  try {
    const guruId = await getGuru(request);

    if (!guruId) {
      return NextResponse.json(
        { message: "Akses ditolak" },
        { status: 401 }
      );
    }

    const { id } = await context.params;
    const body = await request.json();

    await connectDB();

    const tugas = await Tugas.findOne({
      _id: id,
      guruId,
    });

    if (!tugas) {
      return NextResponse.json(
        { message: "Tugas tidak ditemukan" },
        { status: 404 }
      );
    }

    if (body.judul !== undefined) tugas.judul = body.judul;
    if (body.deskripsi !== undefined) tugas.deskripsi = body.deskripsi;
    if (body.mataPelajaran !== undefined) tugas.mataPelajaran = body.mataPelajaran;
    if (body.kelas !== undefined) tugas.kelas = body.kelas;

    if (body.deadline !== undefined) {
      const deadline = new Date(body.deadline);

      if (isNaN(deadline.getTime()) || deadline <= new Date()) {
        return NextResponse.json(
          { message: "Deadline tidak valid" },
          { status: 400 }
        );
      }

      tugas.deadline = deadline;
    }

    if (body.status !== undefined) {
      if (!["AKTIF", "DITUTUP"].includes(body.status)) {
        return NextResponse.json(
          { message: "Status tidak valid" },
          { status: 400 }
        );
      }

      tugas.status = body.status;
    }

    await tugas.save();

    return NextResponse.json({
      message: "Tugas berhasil diperbarui",
      tugas,
    });
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      { message: "Gagal memperbarui tugas" },
      { status: 500 }
    );
  }
}

// DELETE TUGAS
export async function DELETE(
  request: NextRequest,
  context: Context
) {
  try {
    const guruId = await getGuru(request);

    if (!guruId) {
      return NextResponse.json(
        { message: "Akses ditolak" },
        { status: 401 }
      );
    }

    const { id } = await context.params;

    await connectDB();

    const tugas = await Tugas.findOneAndUpdate(
      { _id: id, guruId },
      { status: "DITUTUP" },
      { new: true }
    );

    if (!tugas) {
      return NextResponse.json(
        { message: "Tugas tidak ditemukan" },
        { status: 404 }
      );
    }

    return NextResponse.json({
      message: "Tugas berhasil ditutup",
      tugas,
    });
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      { message: "Gagal menutup tugas" },
      { status: 500 }
    );
  }
}