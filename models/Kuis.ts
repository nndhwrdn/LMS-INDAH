
import mongoose, { Schema, Document, models, model } from "mongoose";

export interface IKuis extends Document {
  judul: string;
  deskripsi: string;
  mataPelajaran: string;
  kelas: string;
  guruId: mongoose.Types.ObjectId;
  jenis: "KUIS" | "ASESMEN";
  deadline: Date;
  durasi: number;
  soal: {
    pertanyaan: string;
    pilihan: string[];
    jawabanBenar: string;
  }[];
  status: "AKTIF" | "DITUTUP";
  createdAt: Date;
  updatedAt: Date;
}

const KuisSchema = new Schema<IKuis>(
  {
    judul: { type: String, required: true, trim: true },
    deskripsi: { type: String, default: "" },
    mataPelajaran: { type: String, required: true },
    kelas: { type: String, required: true },

    guruId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    jenis: {
      type: String,
      enum: ["KUIS", "ASESMEN"],
      default: "KUIS",
    },

    deadline: { type: Date, required: true },
    durasi: { type: Number, default: 30, min: 1 },

    soal: [{
      pertanyaan: { type: String, required: true },
      pilihan: [{ type: String }],
      jawabanBenar: { type: String, required: true },
    }],

    status: {
      type: String,
      enum: ["AKTIF", "DITUTUP"],
      default: "AKTIF",
    },
  },
  { timestamps: true }
);

const Kuis = models.Kuis || model<IKuis>("Kuis", KuisSchema);

export default Kuis;
