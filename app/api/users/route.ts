
import { NextRequest, NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

import { connectDB } from "../../../lib/mongodb";
import User from "../../../models/User";
import mongoose from "mongoose";

const ROLES = [
  "ADMIN",
  "GURU",
  "MURID",
  "WAKAKURI",
  "KEPSEK",
] as const;

type UserRole = (typeof ROLES)[number];

type TokenPayload = {
  id: string;
  role: string;
};

// =====================================
// CEK LOGIN DAN HAK AKSES ADMIN
// =====================================
async function checkAdmin(request: NextRequest) {
  const token = request.cookies.get("token")?.value;
  const secret = process.env.JWT_SECRET;

  if (!token || !secret) {
    return false;
  }

  try {
    const decoded = jwt.verify(token, secret) as TokenPayload;
    return decoded.role === "ADMIN";
  } catch {
    return false;
  }
}

function unauthorized() {
  return NextResponse.json(
    {
      success: false,
      message: "Akses ditolak. Silakan login sebagai Admin.",
    },
    { status: 401 }
  );
}

// =====================================
// GET: AMBIL SEMUA PENGGUNA
// =====================================
export async function GET(request: NextRequest) {
  try {
    if (!(await checkAdmin(request))) return unauthorized();

    await connectDB();

    const users = await User.find()
      .select("-password")
      .sort({ createdAt: -1 })
      .lean();

    return NextResponse.json({
      success: true,
      users: users.map((user) => ({
        id: user._id.toString(),
        name: user.name,
        email: user.email,
        role: user.role,
        createdAt: user.createdAt,
      })),
    });
  } catch (error) {
    console.error("GET USERS ERROR:", error);

    return NextResponse.json(
      { success: false, message: "Gagal mengambil data pengguna." },
      { status: 500 }
    );
  }
}

// =====================================
// POST: TAMBAH PENGGUNA
// =====================================
export async function POST(request: NextRequest) {
  try {
    if (!(await checkAdmin(request))) return unauthorized();

    await connectDB();

    const body = await request.json();
    const { name, email, password, role } = body;

    if (
      typeof name !== "string" ||
      typeof email !== "string" ||
      typeof password !== "string" ||
      !name.trim() ||
      !email.trim() ||
      !password
    ) {
      return NextResponse.json(
        { success: false, message: "Semua data wajib diisi." },
        { status: 400 }
      );
    }

    if (password.length < 6) {
      return NextResponse.json(
        { success: false, message: "Password minimal 6 karakter." },
        { status: 400 }
      );
    }

    if (!ROLES.includes(role as UserRole)) {
      return NextResponse.json(
        { success: false, message: "Role tidak valid." },
        { status: 400 }
      );
    }

    const normalizedEmail = email.trim().toLowerCase();

    const existingUser = await User.findOne({
      email: normalizedEmail,
    });

    if (existingUser) {
      return NextResponse.json(
        { success: false, message: "Email sudah digunakan." },
        { status: 409 }
      );
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = await User.create({
      name: name.trim(),
      email: normalizedEmail,
      password: hashedPassword,
      role,
    });

    return NextResponse.json(
      {
        success: true,
        message: "Pengguna berhasil ditambahkan.",
        user: {
          id: newUser._id.toString(),
          name: newUser.name,
          email: newUser.email,
          role: newUser.role,
        },
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("CREATE USER ERROR:", error);

    return NextResponse.json(
      { success: false, message: "Gagal menambahkan pengguna." },
      { status: 500 }
    );
  }
}

// =====================================
// PATCH: EDIT PENGGUNA
// =====================================
export async function PATCH(request: NextRequest) {
  try {
    if (!(await checkAdmin(request))) return unauthorized();

    await connectDB();

    const body = await request.json();
    const { id, name, email, password, role } = body;

    if (!id || !mongoose.Types.ObjectId.isValid(id)) {
      return NextResponse.json(
        { success: false, message: "ID pengguna tidak valid." },
        { status: 400 }
      );
    }

    if (
      typeof name !== "string" ||
      typeof email !== "string" ||
      !name.trim() ||
      !email.trim()
    ) {
      return NextResponse.json(
        { success: false, message: "Nama dan email wajib diisi." },
        { status: 400 }
      );
    }

    if (!ROLES.includes(role as UserRole)) {
      return NextResponse.json(
        { success: false, message: "Role tidak valid." },
        { status: 400 }
      );
    }

    const normalizedEmail = email.trim().toLowerCase();

    const existingEmail = await User.findOne({
      email: normalizedEmail,
      _id: { $ne: id },
    });

    if (existingEmail) {
      return NextResponse.json(
        { success: false, message: "Email sudah digunakan pengguna lain." },
        { status: 409 }
      );
    }

    const updateData: {
      name: string;
      email: string;
      role: UserRole;
      password?: string;
    } = {
      name: name.trim(),
      email: normalizedEmail,
      role,
    };

    if (password) {
      if (typeof password !== "string" || password.length < 6) {
        return NextResponse.json(
          { success: false, message: "Password minimal 6 karakter." },
          { status: 400 }
        );
      }

      updateData.password = await bcrypt.hash(password, 10);
    }

    const updatedUser = await User.findByIdAndUpdate(
      id,
      updateData,
      { new: true, runValidators: true }
    ).select("-password");

    if (!updatedUser) {
      return NextResponse.json(
        { success: false, message: "Pengguna tidak ditemukan." },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      message: "Data pengguna berhasil diperbarui.",
      user: {
        id: updatedUser._id.toString(),
        name: updatedUser.name,
        email: updatedUser.email,
        role: updatedUser.role,
      },
    });
  } catch (error) {
    console.error("UPDATE USER ERROR:", error);

    return NextResponse.json(
      { success: false, message: "Gagal memperbarui pengguna." },
      { status: 500 }
    );
  }
}

// =====================================
// DELETE: HAPUS PENGGUNA
// =====================================
export async function DELETE(request: NextRequest) {
  try {
    if (!(await checkAdmin(request))) return unauthorized();

    await connectDB();

    const { id } = await request.json();

    if (!id || !mongoose.Types.ObjectId.isValid(id)) {
      return NextResponse.json(
        { success: false, message: "ID pengguna tidak valid." },
        { status: 400 }
      );
    }

    const deletedUser = await User.findByIdAndDelete(id);

    if (!deletedUser) {
      return NextResponse.json(
        { success: false, message: "Pengguna tidak ditemukan." },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      message: "Pengguna berhasil dihapus.",
    });
  } catch (error) {
    console.error("DELETE USER ERROR:", error);

    return NextResponse.json(
      { success: false, message: "Gagal menghapus pengguna." },
      { status: 500 }
    );
  }
}
