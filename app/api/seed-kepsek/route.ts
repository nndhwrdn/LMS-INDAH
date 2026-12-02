
import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";

import { connectDB } from "../../../lib/mongodb";
import User from "../../../models/User";

export async function POST() {
  try {
    await connectDB();

    const email = "kepsek@gmail.com";

    const existingUser = await User.findOne({ email });

    if (existingUser) {
      return NextResponse.json({
        success: false,
        message: "Akun Kepsek sudah tersedia.",
      });
    }

    const hashedPassword = await bcrypt.hash(
      "Kepsek123",
      10
    );

    const kepsek = await User.create({
      name: "Kepala Sekolah",
      email,
      password: hashedPassword,
      role: "KEPSEK",
    });

    return NextResponse.json({
      success: true,
      message: "Akun Kepsek berhasil dibuat!",
      user: {
        name: kepsek.name,
        email: kepsek.email,
        role: kepsek.role,
      },
    });

  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        success: false,
        message: "Gagal membuat akun Kepsek.",
      },
      { status: 500 }
    );
  }
}
