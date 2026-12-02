
import mongoose, { Schema, Document, models, model } from "mongoose";

export interface IJadwal extends Document {
  guruId: mongoose.Types.ObjectId;
  kelasId: mongoose.Types.ObjectId;
  mataPelajaran: string;
  hari: string;
  jamMulai: string;
  jamSelesai: string;
  ruang: string;
  createdAt: Date;
  updatedAt: Date;
}

const JadwalSchema = new Schema<IJadwal>(
  {
    guruId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    kelasId: {
      type: Schema.Types.ObjectId,
      ref: "Kelas",
      required: true,
    },

    mataPelajaran: { type: String, required: true },

    hari: {
      type: String,
      enum: [
        "Senin",
        "Selasa",
        "Rabu",
        "Kamis",
        "Jumat",
        "Sabtu",
      ],
      required: true,
    },

    jamMulai: { type: String, required: true },
    jamSelesai: { type: String, required: true },
    ruang: { type: String, default: "" },
  },
  { timestamps: true }
);

const Jadwal = models.Jadwal || model<IJadwal>("Jadwal", JadwalSchema);

export default Jadwal;
