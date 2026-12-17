
import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import dotenv from "dotenv";

import User from "../models/User";

dotenv.config({ path: ".env.local" });

async function seedGuru() {
  try {
    const mongoUri = process.env.MONGODB_URI;

    if (!mongoUri) {
      throw new Error("MONGODB_URI tidak ditemukan di .env.local");
    }

    await mongoose.connect(mongoUri);
    console.log("MongoDB berhasil terhubung");

    const email = "guru@gmail.com";
    const password = "guru123";

    const hashedPassword = await bcrypt.hash(password, 10);

    const guru = await User.findOneAndUpdate(
      { email },
      {
        name: "Guru Test",
        username: "guru",
        email,
        password: hashedPassword,
        role: "GURU",
      },
      {
        new: true,
        upsert: true,
        runValidators: true,
        setDefaultsOnInsert: true,
      }
    );

    console.log("\n========== SEED GURU BERHASIL ==========");
    console.log("Nama     :", guru.name);
    console.log("Username :", guru.username);
    console.log("Email    :", guru.email);
    console.log("Password :", password);
    console.log("Role     :", guru.role);
    console.log("========================================\n");
  } catch (error) {
    console.error("SEED GURU ERROR:", error);
  } finally {
    await mongoose.disconnect();
  }
}

seedGuru();
