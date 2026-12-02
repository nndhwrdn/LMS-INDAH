import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";

import { connectDB } from "../../../lib/mongodb";
import User from "../../../models/User";

export async function GET() {
  try {
    await connectDB();

    console.log("✅ MongoDB berhasil terhubung");

    const name = "Siswa Citra Negara";
    const email = "siswa@gmail.com";
    const password = "siswa123";
    const role = "MURID";

    // Cek apakah email sudah digunakan
    const existingUser = await User.findOne({
      email: email.toLowerCase(),
    });

    if (existingUser) {
      return NextResponse.json({
        success: false,
        message: "Email siswa sudah terdaftar",
        user: {
          email: existingUser.email,
          role: existingUser.role,
        },
      });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Buat akun siswa
    const student = await User.create({
      name,
      email: email.toLowerCase(),
      password: hashedPassword,
      role,
    });

    console.log("✅ Akun siswa berhasil dibuat");

    return NextResponse.json({
      success: true,
      message: "Akun siswa berhasil dibuat",
      user: {
        id: student._id.toString(),
        name: student.name,
        email: student.email,
        role: student.role,
      },
    });
  } catch (error) {
    console.error("❌ CREATE STUDENT ERROR:", error);

    return NextResponse.json(
      {
        success: false,
        message:
          error instanceof Error
            ? error.message
            : "Gagal membuat akun siswa",
      },
      {
        status: 500,
      }
    );
  }
}