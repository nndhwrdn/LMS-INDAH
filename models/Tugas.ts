
import mongoose, { Schema, Document, models, model } from "mongoose";

export interface ITugas extends Document {
  judul: string;
  deskripsi: string;
  mataPelajaran: string;
  kelas: string;
  guruId: mongoose.Types.ObjectId;
  deadline: Date;
  fileLampiran?: string;
  namaFileLampiran?: string;
  status: "AKTIF" | "DITUTUP";
  createdAt: Date;
  updatedAt: Date;
}

const TugasSchema = new Schema<ITugas>(
  {
    judul: {
      type: String,
      required: true,
      trim: true,
    },

    deskripsi: {
      type: String,
      required: true,
    },

    mataPelajaran: {
      type: String,
      required: true,
    },

    kelas: {
      type: String,
      required: true,
    },

    guruId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    deadline: {
      type: Date,
      required: true,
    },

    fileLampiran: {
      type: String,
      default: "",
    },

    namaFileLampiran: {
      type: String,
      default: "",
    },

    status: {
      type: String,
      enum: ["AKTIF", "DITUTUP"],
      default: "AKTIF",
    },
  },
  {
    timestamps: true,
  }
);

const Tugas =
  models.Tugas || model<ITugas>("Tugas", TugasSchema);

export default Tugas;
