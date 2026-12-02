
import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { connectDB } from "../../../lib/mongodb";
import User from "../../../models/User";

export async function GET() {
  try {
    await connectDB();

    const email = "kurikulum@gmail.com";
    const password = "kurikulum123";

    const existingUser = await User.findOne({ email });

    if (existingUser) {
      console.log("AKUN KURIKULUM SUDAH ADA!");
      console.log("Email:", existingUser.email);
      console.log("Role:", existingUser.role);

      return NextResponse.json({
        message: "Akun Kurikulum sudah tersedia",
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await User.create({
      name: "Kurikulum",
      email,
      password: hashedPassword,
      role: "WAKAKURI",
    });

    console.log("================================");
    console.log("AKUN KURIKULUM BERHASIL DIBUAT");
    console.log("Nama:", user.name);
    console.log("Email:", user.email);
    console.log("Password:", password);
    console.log("Role:", user.role);
    console.log("================================");

    return NextResponse.json({
      message: "Akun Kurikulum berhasil dibuat",
    });
  } catch (error) {
    console.error("CREATE KURIKULUM ERROR:", error);

    return NextResponse.json(
      { message: "Gagal membuat akun Kurikulum" },
      { status: 500 }
    );
  }
}
