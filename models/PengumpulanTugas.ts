
import mongoose, {
  Schema,
  Document,
  models,
  model,
} from "mongoose";

export interface IPengumpulanTugas extends Document {
  tugasId: mongoose.Types.ObjectId;
  siswaId: mongoose.Types.ObjectId;
  fileJawaban: string;
  namaFile: string;
  catatan: string;
  waktuPengumpulan: Date;
  status: "TERKIRIM" | "TERLAMBAT" | "DIBATALKAN";
  createdAt: Date;
  updatedAt: Date;
}

const PengumpulanTugasSchema =
  new Schema<IPengumpulanTugas>(
    {
      tugasId: {
        type: Schema.Types.ObjectId,
        ref: "Tugas",
        required: true,
      },

      siswaId: {
        type: Schema.Types.ObjectId,
        ref: "User",
        required: true,
      },

      fileJawaban: {
        type: String,
        required: true,
      },

      namaFile: {
        type: String,
        required: true,
      },

      catatan: {
        type: String,
        default: "",
      },

      waktuPengumpulan: {
        type: Date,
        default: Date.now,
      },

      status: {
        type: String,
        enum: [
          "TERKIRIM",
          "TERLAMBAT",
          "DIBATALKAN",
        ],
        default: "TERKIRIM",
      },
    },
    {
      timestamps: true,
    }
  );

// Satu siswa hanya memiliki satu pengumpulan aktif
// untuk setiap tugas.
PengumpulanTugasSchema.index(
  { tugasId: 1, siswaId: 1 },
  { unique: true }
);

const PengumpulanTugas =
  models.PengumpulanTugas ||
  model<IPengumpulanTugas>(
    "PengumpulanTugas",
    PengumpulanTugasSchema
  );

export default PengumpulanTugas;
