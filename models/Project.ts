
import mongoose, { Schema, Document, models, model } from "mongoose";

export interface IProjek extends Document {
  judul: string;
  deskripsi: string;
  guruId: mongoose.Types.ObjectId;
  kelasId: mongoose.Types.ObjectId;
  mataPelajaran: string;
  deadline: Date;
  status: "AKTIF" | "DITUTUP";
  createdAt: Date;
  updatedAt: Date;
}

const ProjekSchema = new Schema<IProjek>(
  {
    judul: {
      type: String,
      required: true,
      trim: true,
    },
    deskripsi: {
      type: String,
      default: "",
    },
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
    mataPelajaran: {
      type: String,
      required: true,
    },
    deadline: {
      type: Date,
      required: true,
    },
    status: {
      type: String,
      enum: ["AKTIF", "DITUTUP"],
      default: "AKTIF",
    },
  },
  { timestamps: true }
);

const Projek =
  models.Projek || model<IProjek>("Projek", ProjekSchema);

export default Projek;
