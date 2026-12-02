
import mongoose, { Schema, Document, models, model } from "mongoose";

export interface INilai extends Document {
  siswaId: mongoose.Types.ObjectId;
  guruId: mongoose.Types.ObjectId;
  kelas: string;
  mataPelajaran: string;
  sumber: "TUGAS" | "KUIS" | "ASESMEN";
  sumberId: mongoose.Types.ObjectId;
  nilai: number;
  catatan: string;
  createdAt: Date;
  updatedAt: Date;
}

const NilaiSchema = new Schema<INilai>(
  {
    siswaId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    guruId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    kelas: { type: String, required: true },
    mataPelajaran: { type: String, required: true },

    sumber: {
      type: String,
      enum: ["TUGAS", "KUIS", "ASESMEN"],
      required: true,
    },

    sumberId: {
      type: Schema.Types.ObjectId,
      required: true,
    },

    nilai: {
      type: Number,
      required: true,
      min: 0,
      max: 100,
    },

    catatan: { type: String, default: "" },
  },
  { timestamps: true }
);

NilaiSchema.index(
  { siswaId: 1, sumber: 1, sumberId: 1 },
  { unique: true }
);

const Nilai = models.Nilai || model<INilai>("Nilai", NilaiSchema);

export default Nilai;
