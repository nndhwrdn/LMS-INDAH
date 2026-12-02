
import mongoose, { Schema, Document, models, model } from "mongoose";

export interface IKelas extends Document {
  namaKelas: string;
  tingkat: string;
  jurusan: string;
  tahunAjaran: string;
  siswaIds: mongoose.Types.ObjectId[];
  pengajar: {
    guruId: mongoose.Types.ObjectId;
    mataPelajaran: string;
  }[];
  createdAt: Date;
  updatedAt: Date;
}

const KelasSchema = new Schema<IKelas>(
  {
    namaKelas: { type: String, required: true, trim: true },
    tingkat: { type: String, required: true },
    jurusan: { type: String, required: true },
    tahunAjaran: { type: String, required: true },

    siswaIds: [{
      type: Schema.Types.ObjectId,
      ref: "User",
    }],

    pengajar: [{
      guruId: {
        type: Schema.Types.ObjectId,
        ref: "User",
        required: true,
      },
      mataPelajaran: {
        type: String,
        required: true,
      },
    }],
  },
  { timestamps: true }
);

const Kelas = models.Kelas || model<IKelas>("Kelas", KelasSchema);

export default Kelas;
