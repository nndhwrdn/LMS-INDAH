
import { NextRequest, NextResponse } from "next/server";
import bcrypt from "bcryptjs";

import { connectDB } from "../../../lib/mongodb";
import User from "../../../models/User";

export async function POST(request: NextRequest) {
  try {
    await connectDB();

    const body = await request.json();

    // VALIDASI INPUT
    const name =
      typeof body.name === "string" ? body.name.trim() : "";

    const email =
      typeof body.email === "string"
        ? body.email.trim().toLowerCase()
        : "";

    const password =
      typeof body.password === "string" ? body.password : "";

    if (!name || !email || !password) {
      return NextResponse.json(
        {
          success: false,
          message: "Nama, email, dan password wajib diisi",
        },
        { status: 400 }
      );
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json(
        {
          success: false,
          message: "Format email tidak valid",
        },
        { status: 400 }
      );
    }

    if (password.length < 6) {
      return NextResponse.json(
        {
          success: false,
          message: "Password minimal 6 karakter",
        },
        { status: 400 }
      );
    }

    // MEMBUAT USERNAME DARI EMAIL
    const username = email.split("@")[0];

    // CEK EMAIL
    const existingEmail = await User.findOne({ email });

    if (existingEmail) {
      return NextResponse.json(
        {
          success: false,
          message:
            existingEmail.role === "GURU"
              ? "Akun guru dengan email ini sudah terdaftar"
              : "Email sudah digunakan oleh akun lain",
        },
        { status: 409 }
      );
    }

    // CEK USERNAME
    const existingUsername = await User.findOne({ username });

    if (existingUsername) {
      return NextResponse.json(
        {
          success: false,
          message: "Username sudah digunakan",
        },
        { status: 409 }
      );
    }

    // HASH PASSWORD
    const hashedPassword = await bcrypt.hash(password, 10);

    // SIMPAN AKUN GURU
    const guru = await User.create({
      name,
      username,
      email,
      password: hashedPassword,
      role: "GURU",
    });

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
