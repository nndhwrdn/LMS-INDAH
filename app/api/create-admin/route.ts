import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";

import { connectDB } from "../../../lib/mongodb";
import User from "../../../models/User";

export async function GET() {
  try {
    await connectDB();

    const email = "admin@gmail.com";
    const password = "admin123";
    const name = "Administrator";

    // Cek apakah email sudah ada
    const existingUser = await User.findOne({
      email: email.toLowerCase(),
    });

    // Kalau sudah ada
    if (existingUser) {
      // Kalau sudah ADMIN
      if (existingUser.role === "ADMIN") {
        return NextResponse.json({
          success: true,
          message: "User ADMIN sudah tersedia",
          user: {
            email: existingUser.email,
            role: existingUser.role,
          },
        });
      }

      // Kalau user ada tapi bukan ADMIN
      existingUser.role = "ADMIN";
      await existingUser.save();

      return NextResponse.json({
        success: true,
        message: "Role user berhasil diubah menjadi ADMIN",
        user: {
          email: existingUser.email,
          role: existingUser.role,
        },
      });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Buat ADMIN
    const admin = await User.create({
      name,
      email: email.toLowerCase(),
      password: hashedPassword,
      role: "ADMIN",
    });

    return NextResponse.json({
      success: true,
      message: "Admin berhasil dibuat",
      user: {
        id: admin._id,
        name: admin.name,
        email: admin.email,
        role: admin.role,
      },
    });
  } catch (error) {
    console.error("Create Admin Error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Gagal membuat admin",
      },
      {
        status: 500,
      }
    );
  }
}