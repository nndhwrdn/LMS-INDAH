
import mongoose, { Schema, Document, models, model } from "mongoose";

export interface IMateri extends Document {
  judul: string;
  deskripsi: string;
  mataPelajaran: string;
  kelas: string;
  guruId: mongoose.Types.ObjectId;
  fileMateri: string;
  namaFile: string;
  createdAt: Date;
  updatedAt: Date;
}

const MateriSchema = new Schema<IMateri>(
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

    fileMateri: { type: String, default: "" },
    namaFile: { type: String, default: "" },
  },
  { timestamps: true }
);

const Materi = models.Materi || model<IMateri>("Materi", MateriSchema);

export default Materi;
