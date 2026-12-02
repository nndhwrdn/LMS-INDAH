
import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

import { connectDB } from "../../../../lib/mongodb";
import User from "../../../../models/User";

export async function POST(request: Request) {
  try {
    await connectDB();

    const body = await request.json();

    const email =
      typeof body.email === "string"
        ? body.email.trim().toLowerCase()
        : "";

    const password =
      typeof body.password === "string"
        ? body.password
        : "";

    const remember = body.remember === true;

    if (!email || !password) {
      return NextResponse.json(
        {
          success: false,
          message: "Email dan password wajib diisi",
        },
        { status: 400 }
      );
    }

    // Cari akun berdasarkan email
    const user = await User.findOne({ email });

    console.log("LOGIN CHECK:", {
      userFound: Boolean(user),
      role: user?.role ?? null,
    });

    if (!user) {
      return NextResponse.json(
        {
          success: false,
          message: "Email tidak ditemukan",
        },
        { status: 401 }
      );
    }

    // Periksa password
    const passwordMatch = await bcrypt.compare(
      password,
      user.password
    );

    console.log("PASSWORD MATCH:", passwordMatch);

    if (!passwordMatch) {
      return NextResponse.json(
        {
          success: false,
          message: "Password tidak cocok",
        },
        { status: 401 }
      );
    }

    const jwtSecret = process.env.JWT_SECRET;

    if (!jwtSecret) {
      return NextResponse.json(
        {
          success: false,
          message: "JWT_SECRET belum ditemukan",
        },
        { status: 500 }
      );
    }

    const token = jwt.sign(
      {
        id: user._id.toString(),
        name: user.name,
        email: user.email,
        role: user.role,
      },
      jwtSecret,
      {
        expiresIn: remember ? "7d" : "1d",
      }
    );

    const response = NextResponse.json(
      {
        success: true,
        message: "Login berhasil",
        user: {
          id: user._id.toString(),
          name: user.name,
          email: user.email,
          role: user.role,
        },
      },
      { status: 200 }
    );

    response.cookies.set("token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: remember
        ? 60 * 60 * 24 * 7
        : 60 * 60 * 24,
      path: "/",
    });

    return response;
  } catch (error) {
    console.error("LOGIN ERROR:", error);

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
