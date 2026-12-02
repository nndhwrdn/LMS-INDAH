
import { NextRequest, NextResponse } from "next/server";
import bcrypt from "bcryptjs";

import { connectDB } from "../../../lib/mongodb";
import User from "../../../models/User";

export async function POST(request: NextRequest) {
  try {
    await connectDB();

    console.log("MongoDB berhasil terhubung");

    const body = await request.json();

    const { name, email, password } = body;

    // VALIDASI
    if (!name || !email || !password) {
      return NextResponse.json(
        {
          success: false,
          message: "Nama, email, dan password wajib diisi",
        },
        { status: 400 }
      );
    }

    // NORMALISASI DATA
    const normalizedName = name.trim();
    const normalizedEmail = email.trim().toLowerCase();

    // USERNAME OTOMATIS DARI EMAIL
    const username = normalizedEmail.split("@")[0];

    // CEK EMAIL
    const existingEmail = await User.findOne({
      email: normalizedEmail,
    });

    if (existingEmail) {
      return NextResponse.json(
        {
          success: false,
          message: "Email sudah terdaftar",
        },
        { status: 400 }
      );
    }

    // CEK USERNAME
    const existingUsername = await User.findOne({
      username,
    });

    if (existingUsername) {
      return NextResponse.json(
        {
          success: false,
          message: "Username dari email ini sudah digunakan",
        },
        { status: 400 }
      );
    }

    // HASH PASSWORD
    const hashedPassword = await bcrypt.hash(password, 10);

    // SIMPAN AKUN GURU
    const guru = await User.create({
      name: normalizedName,
      username,
      email: normalizedEmail,
      password: hashedPassword,
      role: "GURU",
    });

    console.log("Akun guru berhasil dibuat");
    console.log("Email:", guru.email);
    console.log("Role:", guru.role);

    return NextResponse.json(
      {
        success: true,
        message: "Akun guru berhasil dibuat",
        user: {
          id: guru._id.toString(),
          name: guru.name,
          username: guru.username,
          email: guru.email,
          role: guru.role,
        },
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("CREATE GURU ERROR:", error);

    return NextResponse.json(
      {
        success: false,
        message:
          error instanceof Error
            ? error.message
            : "Terjadi kesalahan server",
      },
      { status: 500 }
    );
  }
}
