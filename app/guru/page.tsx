
"use client";

import { useEffect, useState } from "react";
import type { FormEvent } from "react";
import "./guru.css";

/* =====================================================
   TYPE DATA
===================================================== */

type Menu = "dashboard" | "kelas" | "asesmen" | "projek" | "jadwal" | "nilai";
type Entity = "student" | "assessment" | "project" | "schedule" | "grade";

type Student = {
  id: number;
  name: string;
  nis: string;
  className: string;
};

type Assessment = {
  id: number;
  title: string;
  subject: string;
  className: string;
  deadline: string;
  questions: string;
  attachmentName: string;
  attachmentData: string;
};

type Project = {
  id: number;
  title: string;
  className: string;
  deadline: string;
  description: string;
};

type Schedule = {
  id: number;
  time: string;
  subject: string;
  className: string;
  room: string;
};

type Grade = {
  id: number;
  student: string;
  className: string;
  subject: string;
  score: number;
};

type ModalData = {
  entity: Entity;
  id: number | null;
  values: Record<string, string>;
};

type Field = {
  name: string;
  label: string;
  placeholder: string;
  type?: string;
  multiline?: boolean;
  options?: string[];
};

/* =====================================================
   DATA AWAL
===================================================== */

const classOptions = [
  "X PPLG 1",
  "X PPLG 2",
  "XI PPLG 1",
  "XI PPLG 2",
  "XII PPLG 1",
  "XII PPLG 2",
];

const menus: { id: Menu; label: string; icon: string }[] = [
  { id: "dashboard", label: "Dashboard", icon: "▦" },
  { id: "kelas", label: "Kelas Saya", icon: "♙" },
  { id: "asesmen", label: "Asesmen", icon: "▣" },
  { id: "projek", label: "Projek", icon: "▤" },
  { id: "jadwal", label: "Jadwal Guru", icon: "◷" },
  { id: "nilai", label: "Nilai", icon: "★" },
];

const initialStudents: Student[] = [
  { id: 1, name: "Andi Saputra", nis: "2024001", className: "XI PPLG 1" },
  { id: 2, name: "Siti Nurhaliza", nis: "2024002", className: "XI PPLG 1" },
  { id: 3, name: "Budi Santoso", nis: "2024003", className: "XI PPLG 1" },
  { id: 4, name: "Dewi Anggraini", nis: "2024004", className: "XI PPLG 1" },
  { id: 5, name: "Rizky Ramadhan", nis: "2024005", className: "XI PPLG 2" },
  { id: 6, name: "Putri Amelia", nis: "2024006", className: "XI PPLG 2" },
  { id: 7, name: "Fajar Nugraha", nis: "2024007", className: "XI PPLG 2" },
  { id: 8, name: "Nadia Putri", nis: "2024008", className: "XII PPLG 1" },
];

const initialAssessments: Assessment[] = [
  {
    id: 1,
    title: "Asesmen HTML Dasar",
    subject: "Pengembangan Web",
    className: "XI PPLG 1",
    deadline: "2026-12-20",
    questions:
      "Jelaskan pengertian HTML.\nApa fungsi tag heading?\nSebutkan struktur dasar HTML.",
    attachmentName: "",
    attachmentData: "",
  },
];

const initialProjects: Project[] = [
  {
    id: 1,
    title: "Website Sekolah",
    className: "XI PPLG 1",
    deadline: "2026-12-25",
    description: "Membuat website sekolah sederhana.",
  },
];

const initialSchedules: Schedule[] = [
  {
    id: 1,
    time: "07:00 - 08:30",
    subject: "Pengembangan Web",
    className: "XI PPLG 1",
    room: "Lab Komputer 1",
  },
  {
    id: 2,
    time: "09:00 - 10:30",
    subject: "Pemrograman Dasar",
    className: "XI PPLG 2",
    room: "Lab Komputer 2",
  },
  {
    id: 3,
    time: "13:00 - 14:30",
    subject: "Basis Data",
    className: "XII PPLG 1",
    room: "Ruang 203",
  },
];

const initialGrades: Grade[] = [
  {
    id: 1,
    student: "Andi Saputra",
    className: "XI PPLG 1",
    subject: "Pengembangan Web",
    score: 85,
  },
  {
    id: 2,
    student: "Siti Nurhaliza",
    className: "XI PPLG 1",
    subject: "Pengembangan Web",
    score: 90,
  },
  {
    id: 3,
    student: "Budi Santoso",
    className: "XI PPLG 1",
    subject: "Pengembangan Web",
    score: 78,
  },
  {
    id: 4,
    student: "Dewi Anggraini",
    className: "XI PPLG 1",
    subject: "Pengembangan Web",
    score: 92,
  },
];

/* =====================================================
   HELPER
===================================================== */

function readData<T>(key: string, fallback: T): T {
  try {
    const saved = localStorage.getItem(key);
    return saved ? (JSON.parse(saved) as T) : fallback;
  } catch {
    return fallback;
  }
}

function newId() {
  return Date.now() + Math.floor(Math.random() * 1000);
}

const entityFields: Record<Entity, Field[]> = {
  student: [
    {
      name: "name",
      label: "Nama Siswa",
      placeholder: "Masukkan nama lengkap siswa",
    },
    {
      name: "nis",
      label: "Nomor Induk Siswa (NIS)",
      placeholder: "Masukkan NIS siswa",
    },
    {
      name: "className",
      label: "Kelas",
      placeholder: "Pilih kelas",
      options: classOptions,
    },
  ],

  assessment: [
    {
      name: "title",
      label: "Judul Asesmen",
      placeholder: "Contoh: Asesmen HTML Dasar",
    },
    {
      name: "subject",
      label: "Mata Pelajaran",
      placeholder: "Masukkan mata pelajaran",
    },
    {
      name: "className",
      label: "Kelas Tujuan",
      placeholder: "Pilih kelas",
      options: classOptions,
    },
    {
      name: "deadline",
      label: "Batas Pengumpulan",
      placeholder: "",
      type: "date",
    },
    {
      name: "questions",
      label: "Isi Soal Asesmen",
      placeholder:
        "Tulis soal di sini. Pisahkan setiap soal dengan baris baru.",
      multiline: true,
    },
  ],

  project: [
    {
      name: "title",
      label: "Nama Projek",
      placeholder: "Masukkan nama projek",
    },
    {
      name: "className",
      label: "Kelas Tujuan",
      placeholder: "Pilih kelas",
      options: classOptions,
    },
    {
      name: "description",
      label: "Deskripsi Projek",
      placeholder: "Jelaskan tugas atau projek yang harus dikerjakan siswa",
      multiline: true,
    },
    {
      name: "deadline",
      label: "Batas Pengumpulan",
      placeholder: "",
      type: "date",
    },
  ],

  schedule: [
    {
      name: "time",
      label: "Waktu Mengajar",
      placeholder: "Contoh: 07:00 - 08:30",
    },
    {
      name: "subject",
      label: "Mata Pelajaran",
      placeholder: "Masukkan mata pelajaran",
    },
    {
      name: "className",
      label: "Kelas",
      placeholder: "Pilih kelas",
      options: classOptions,
    },
    {
      name: "room",
      label: "Ruangan",
      placeholder: "Contoh: Lab Komputer 1",
    },
  ],

  grade: [
    {
      name: "student",
      label: "Nama Siswa",
      placeholder: "Masukkan nama siswa",
    },
    {
      name: "className",
      label: "Kelas",
      placeholder: "Pilih kelas",
      options: classOptions,
    },
    {
      name: "subject",
      label: "Mata Pelajaran",
      placeholder: "Masukkan mata pelajaran",
    },
    {
      name: "score",
      label: "Nilai (0–100)",
      placeholder: "Masukkan nilai",
      type: "number",
    },
  ],
};

const entityTitles: Record<Entity, string> = {
  student: "Data Siswa",
  assessment: "Asesmen",
  project: "Projek Pembelajaran",
  schedule: "Jadwal Mengajar",
  grade: "Nilai Siswa",
};

/* =====================================================
   HALAMAN GURU
===================================================== */

export default function GuruPage() {
  const [activeMenu, setActiveMenu] = useState<Menu>("dashboard");
  const [search, setSearch] = useState("");
  const [selectedClass, setSelectedClass] = useState("XI PPLG 1");
  const [notice, setNotice] = useState("");

  const [students, setStudents] = useState<Student[]>(initialStudents);
  const [assessments, setAssessments] =
    useState<Assessment[]>(initialAssessments);
  const [projects, setProjects] = useState<Project[]>(initialProjects);
  const [schedules, setSchedules] = useState<Schedule[]>(initialSchedules);
  const [grades, setGrades] = useState<Grade[]>(initialGrades);

  const [hydrated, setHydrated] = useState(false);
  const [modal, setModal] = useState<ModalData | null>(null);
  const [formError, setFormError] = useState("");

  const [uploadName, setUploadName] = useState("");
  const [uploadData, setUploadData] = useState("");

  /* =====================================================
     LOAD DATA - MENCEGAH HYDRATION ERROR
  ===================================================== */

  useEffect(() => {
    setStudents(readData("guru_students", initialStudents));

    const savedAssessments = readData<any[]>(
      "guru_assessments",
      initialAssessments
    );

    // Normalisasi data asesmen lama agar tidak undefined.
    const normalizedAssessments: Assessment[] = savedAssessments.map(
      (item) => ({
        ...item,
        questions:
          typeof item.questions === "string" ? item.questions : "",
        attachmentName:
          typeof item.attachmentName === "string"
            ? item.attachmentName
            : "",
        attachmentData:
          typeof item.attachmentData === "string"
            ? item.attachmentData
            : "",
      })
    );

    setAssessments(normalizedAssessments);
    setProjects(readData("guru_projects", initialProjects));
    setSchedules(readData("guru_schedules", initialSchedules));
    setGrades(readData("guru_grades", initialGrades));

    setHydrated(true);
  }, []);

  /* =====================================================
     SIMPAN DATA
  ===================================================== */

  useEffect(() => {
    if (!hydrated) return;

    try {
      localStorage.setItem("guru_students", JSON.stringify(students));
      localStorage.setItem(
        "guru_assessments",
        JSON.stringify(assessments)
      );
      localStorage.setItem("guru_projects", JSON.stringify(projects));
      localStorage.setItem("guru_schedules", JSON.stringify(schedules));
      localStorage.setItem("guru_grades", JSON.stringify(grades));
    } catch {
      setNotice(
        "Penyimpanan browser penuh. Coba gunakan foto dengan ukuran lebih kecil."
      );
    }
  }, [hydrated, students, assessments, projects, schedules, grades]);

  /* =====================================================
     FILTER DATA
  ===================================================== */

  const classes = Array.from(
    new Set([...classOptions, ...students.map((s) => s.className)])
  );

  const visibleStudents = students.filter(
    (student) =>
      student.className === selectedClass &&
      `${student.name} ${student.nis}`
        .toLowerCase()
        .includes(search.toLowerCase())
  );

  const visibleGrades = grades.filter(
    (grade) =>
      grade.className === selectedClass &&
      `${grade.student} ${grade.subject}`
        .toLowerCase()
        .includes(search.toLowerCase())
  );

  /* =====================================================
     JUDUL HALAMAN
  ===================================================== */

  const pageTitles: Record<Menu, string> = {
    dashboard: "Selamat Datang, Guru!",
    kelas: "Kelas Saya",
    asesmen: "Asesmen",
    projek: "Projek Pembelajaran",
    jadwal: "Jadwal Guru",
    nilai: "Nilai Siswa",
  };

  const pageDescriptions: Record<Menu, string> = {
    dashboard: "Selamat datang di E-Learning Citra Negara.",
    kelas: "Kelola kelas dan data peserta didik.",
    asesmen:
      "Buat asesmen dengan menulis soal atau mengunggah foto tugas.",
    projek: "Buat dan pantau projek pembelajaran.",
    jadwal: "Lihat dan kelola jadwal mengajar.",
    nilai: "Kelola hasil belajar peserta didik.",
  };

  /* =====================================================
     FUNGSI UMUM
  ===================================================== */

  function notify(message: string) {
    setNotice(message);
  }

  function goTo(menu: Menu) {
    setActiveMenu(menu);
    setSearch("");
    setNotice("");
  }

  function openModal(entity: Entity, item?: any) {
    const values: Record<string, string> = {};

    entityFields[entity].forEach((field) => {
      const value = item?.[field.name];

      values[field.name] =
        value !== undefined && value !== null ? String(value) : "";
    });

    if (!item && entityFields[entity].some((field) => field.name === "className")) {
      values.className = selectedClass;
    }

    setUploadName(
      typeof item?.attachmentName === "string"
        ? item.attachmentName
        : ""
    );

    setUploadData(
      typeof item?.attachmentData === "string"
        ? item.attachmentData
        : ""
    );

    setFormError("");

    setModal({
      entity,
      id: item?.id ?? null,
      values,
    });
  }

  function closeModal() {
    setModal(null);
    setFormError("");
    setUploadName("");
    setUploadData("");
  }

  function updateField(name: string, value: string) {
    setModal((current) =>
      current
        ? {
            ...current,
            values: {
              ...current.values,
              [name]: value,
            },
          }
        : null
    );
  }

  /* =====================================================
     UPLOAD FOTO ASESMEN
  ===================================================== */

  function handleFileUpload(file?: File) {
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setFormError("File harus berupa gambar.");
      return;
    }

    if (file.size > 1024 * 1024) {
      setFormError(
        "Ukuran foto maksimal 1 MB. Silakan kompres foto terlebih dahulu."
      );
      return;
    }

    const reader = new FileReader();

    reader.onload = () => {
      if (typeof reader.result === "string") {
        setUploadName(file.name);
        setUploadData(reader.result);
        setFormError("");
      }
    };

    reader.onerror = () => {
      setFormError("Foto gagal dibaca. Silakan coba lagi.");
    };

    reader.readAsDataURL(file);
  }

  /* =====================================================
     SIMPAN FORM
  ===================================================== */

  function saveModal(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (!modal) return;

    const { entity, id, values } = modal;

    // Validasi field wajib.
    for (const field of entityFields[entity]) {
      // Soal asesmen tidak diwajibkan karena guru boleh
      // menggunakan foto tugas sebagai pengganti soal tertulis.
      if (entity === "assessment" && field.name === "questions") {
        continue;
      }

      if (!values[field.name]?.trim()) {
        setFormError(`${field.label} wajib diisi.`);
        return;
      }
    }

    // Validasi asesmen: harus ada soal atau foto.
    if (entity === "assessment") {
      const questions = (values.questions || "").trim();

      if (!questions && !uploadData) {
        setFormError(
          "Isi soal atau unggah foto tugas terlebih dahulu."
        );
        return;
      }
    }

    // Validasi nilai.
    if (entity === "grade") {
      const score = Number(values.score);

      if (!Number.isFinite(score) || score < 0 || score > 100) {
        setFormError("Nilai harus berada di antara 0 sampai 100.");
        return;
      }
    }

    // Data siswa.
    if (entity === "student") {
      const duplicate = students.some(
        (item) => item.nis === values.nis && item.id !== id
      );

      if (duplicate) {
        setFormError("NIS tersebut sudah digunakan siswa lain.");
        return;
      }

      const data: Student = {
        id: id ?? newId(),
        name: values.name.trim(),
        nis: values.nis.trim(),
        className: values.className,
      };

      setStudents((old) =>
        id === null
          ? [...old, data]
          : old.map((item) => (item.id === id ? data : item))
      );
    }

    // Data asesmen.
    if (entity === "assessment") {
      const data: Assessment = {
        id: id ?? newId(),
        title: values.title.trim(),
        subject: values.subject.trim(),
        className: values.className,
        deadline: values.deadline,
        questions: (values.questions || "").trim(),
        attachmentName: uploadName,
        attachmentData: uploadData,
      };

      setAssessments((old) =>
        id === null
          ? [...old, data]
          : old.map((item) => (item.id === id ? data : item))
      );
    }

    // Data projek.
    if (entity === "project") {
      const data: Project = {
        id: id ?? newId(),
        title: values.title.trim(),
        className: values.className,
        description: values.description.trim(),
        deadline: values.deadline,
      };

      setProjects((old) =>
        id === null
          ? [...old, data]
          : old.map((item) => (item.id === id ? data : item))
      );
    }

    // Data jadwal.
    if (entity === "schedule") {
      const data: Schedule = {
        id: id ?? newId(),
        time: values.time.trim(),
        subject: values.subject.trim(),
        className: values.className,
        room: values.room.trim(),
      };

      setSchedules((old) =>
        id === null
          ? [...old, data]
          : old.map((item) => (item.id === id ? data : item))
      );
    }

    // Data nilai.
    if (entity === "grade") {
      const data: Grade = {
        id: id ?? newId(),
        student: values.student.trim(),
        className: values.className,
        subject: values.subject.trim(),
        score: Number(values.score),
      };

      setGrades((old) =>
        id === null
          ? [...old, data]
          : old.map((item) => (item.id === id ? data : item))
      );
    }

    notify(
      `${entityTitles[entity]} berhasil ${
        id === null ? "ditambahkan" : "diperbarui"
      }.`
    );

    closeModal();
  }

  /* =====================================================
     HAPUS DATA
  ===================================================== */

  function deleteItem(entity: Entity, id: number) {
    if (!window.confirm("Yakin ingin menghapus data ini?")) return;

    if (entity === "student") {
      setStudents((old) => old.filter((item) => item.id !== id));
    }

    if (entity === "assessment") {
      setAssessments((old) => old.filter((item) => item.id !== id));
    }

    if (entity === "project") {
      setProjects((old) => old.filter((item) => item.id !== id));
    }

    if (entity === "schedule") {
      setSchedules((old) => old.filter((item) => item.id !== id));
    }

    if (entity === "grade") {
      setGrades((old) => old.filter((item) => item.id !== id));
    }

    notify("Data berhasil dihapus.");
  }

  /* =====================================================
     DASHBOARD
  ===================================================== */

  function renderDashboard() {
    return (
      <>
        <div className="guru-stats">
          <Stat
            title="Jumlah Kelas"
            value={String(classes.length)}
            icon="♙"
          />
          <Stat
            title="Total Siswa"
            value={String(students.length)}
            icon="▤"
          />
          <Stat
            title="Asesmen"
            value={String(assessments.length)}
            icon="▣"
          />
          <Stat
            title="Projek"
            value={String(projects.length)}
            icon="✓"
          />
        </div>

        <div className="guru-card">
          <div className="guru-card-heading">
            <div>
              <h3>Jadwal Mengajar</h3>
              <p>Ringkasan jadwal mengajar.</p>
            </div>

            <button
              className="guru-button"
              onClick={() => goTo("jadwal")}
            >
              Lihat Semua
            </button>
          </div>

          {schedules.slice(0, 3).map((item) => (
            <div className="guru-row" key={item.id}>
              <b>{item.time}</b>
              <div>
                <strong>{item.subject}</strong>
                <small>
                  {item.className} · {item.room}
                </small>
              </div>
            </div>
          ))}
        </div>

        <div className="guru-card">
          <h3>Aktivitas Pembelajaran</h3>

          <div className="guru-row">
            <span>▣</span>
            <div>
              <strong>{assessments.length} asesmen tersedia</strong>
              <small>Kelola asesmen pembelajaran.</small>
            </div>
          </div>

          <div className="guru-row">
            <span>▤</span>
            <div>
              <strong>{projects.length} projek tersedia</strong>
              <small>Pantau projek peserta didik.</small>
            </div>
          </div>
        </div>
      </>
    );
  }

  /* =====================================================
     KELAS SAYA
  ===================================================== */

  function renderClasses() {
    return (
      <div className="guru-card">
        <div className="guru-toolbar">
          <select
            value={selectedClass}
            onChange={(e) => setSelectedClass(e.target.value)}
          >
            {classes.map((item) => (
              <option key={item}>{item}</option>
            ))}
          </select>

          <button
            className="guru-button primary"
            onClick={() => openModal("student")}
          >
            + Tambah Siswa
          </button>
        </div>

        <input
          className="guru-search"
          placeholder="Cari nama atau NIS..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <div className="guru-table-wrap">
          <table className="guru-table">
            <thead>
              <tr>
                <th>No.</th>
                <th>Nama</th>
                <th>NIS</th>
                <th>Kelas</th>
                <th>Aksi</th>
              </tr>
            </thead>

            <tbody>
              {visibleStudents.map((student, index) => (
                <tr key={student.id}>
                  <td>{index + 1}</td>
                  <td>{student.name}</td>
                  <td>{student.nis}</td>
                  <td>{student.className}</td>

                  <td className="guru-actions">
                    <button onClick={() => openModal("student", student)}>
                      Edit
                    </button>

                    <button
                      className="danger"
                      onClick={() => deleteItem("student", student.id)}
                    >
                      Hapus
                    </button>
                  </td>
                </tr>
              ))}

              {visibleStudents.length === 0 && (
                <tr>
                  <td colSpan={5}>Data siswa tidak ditemukan.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    );
  }

  /* =====================================================
     ASESMEN
  ===================================================== */

  function renderAssessments() {
    return (
      <div className="guru-card">
        <div className="guru-card-heading">
          <div>
            <h3>Daftar Asesmen</h3>
            <p>
              Buat soal sendiri atau unggah foto tugas untuk siswa.
            </p>
          </div>

          <button
            className="guru-button primary"
            onClick={() => openModal("assessment")}
          >
            + Buat Asesmen
          </button>
        </div>

        <div className="guru-table-wrap">
          <table className="guru-table">
            <thead>
              <tr>
                <th>Judul</th>
                <th>Mata Pelajaran</th>
                <th>Kelas</th>
                <th>Deadline</th>
                <th>Isi Tugas</th>
                <th>Aksi</th>
              </tr>
            </thead>

            <tbody>
              {assessments.map((item) => {
                // Pengamanan data asesmen lama.
                const questions =
                  typeof item.questions === "string"
                    ? item.questions
                    : "";

                const attachmentName =
                  typeof item.attachmentName === "string"
                    ? item.attachmentName
                    : "";

                const questionCount = questions
                  .split("\n")
                  .filter((question) => question.trim().length > 0).length;

                return (
                  <tr key={item.id}>
                    <td>{item.title}</td>
                    <td>{item.subject}</td>
                    <td>{item.className}</td>
                    <td>{item.deadline}</td>

                    <td>
                      {questionCount > 0
                        ? `${questionCount} soal`
                        : attachmentName
                          ? "Foto tugas"
                          : "Belum ada soal"}

                      {attachmentName && (
                        <small style={{ display: "block" }}>
                          📎 {attachmentName}
                        </small>
                      )}
                    </td>

                    <td className="guru-actions">
                      <button
                        onClick={() => openModal("assessment", item)}
                      >
                        Edit
                      </button>

                      <button
                        className="danger"
                        onClick={() =>
                          deleteItem("assessment", item.id)
                        }
                      >
                        Hapus
                      </button>
                    </td>
                  </tr>
                );
              })}

              {assessments.length === 0 && (
                <tr>
                  <td colSpan={6}>Belum ada asesmen.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <p className="guru-note">
          Asesmen dapat berisi pertanyaan tertulis, foto tugas, atau
          keduanya.
        </p>
      </div>
    );
  }

  /* =====================================================
     PROJEK
  ===================================================== */

  function renderProjects() {
    return (
      <div className="guru-card">
        <div className="guru-card-heading">
          <div>
            <h3>Daftar Projek</h3>
            <p>Kelola projek pembelajaran.</p>
          </div>

          <button
            className="guru-button primary"
            onClick={() => openModal("project")}
          >
            + Tambah Projek
          </button>
        </div>

        <div className="guru-table-wrap">
          <table className="guru-table">
            <thead>
              <tr>
                <th>Nama Projek</th>
                <th>Kelas</th>
                <th>Deskripsi</th>
                <th>Deadline</th>
                <th>Aksi</th>
              </tr>
            </thead>

            <tbody>
              {projects.map((item) => (
                <tr key={item.id}>
                  <td>{item.title}</td>
                  <td>{item.className}</td>
                  <td>{item.description}</td>
                  <td>{item.deadline}</td>

                  <td className="guru-actions">
                    <button onClick={() => openModal("project", item)}>
                      Edit
                    </button>

                    <button
                      className="danger"
                      onClick={() => deleteItem("project", item.id)}
                    >
                      Hapus
                    </button>
                  </td>
                </tr>
              ))}

              {projects.length === 0 && (
                <tr>
                  <td colSpan={5}>Belum ada projek.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    );
  }

  /* =====================================================
     JADWAL GURU
  ===================================================== */

  function renderSchedule() {
    return (
      <div className="guru-card">
        <div className="guru-card-heading">
          <div>
            <h3>Jadwal Mengajar</h3>
            <p>Kelola data jadwal mengajar.</p>
          </div>

          <button
            className="guru-button primary"
            onClick={() => openModal("schedule")}
          >
            + Tambah Jadwal
          </button>
        </div>

        <div className="guru-table-wrap">
          <table className="guru-table">
            <thead>
              <tr>
                <th>Waktu</th>
                <th>Mata Pelajaran</th>
                <th>Kelas</th>
                <th>Ruangan</th>
                <th>Aksi</th>
              </tr>
            </thead>

            <tbody>
              {schedules.map((item) => (
                <tr key={item.id}>
                  <td>{item.time}</td>
                  <td>{item.subject}</td>
                  <td>{item.className}</td>
                  <td>{item.room}</td>

                  <td className="guru-actions">
                    <button onClick={() => openModal("schedule", item)}>
                      Edit
                    </button>

                    <button
                      className="danger"
                      onClick={() => deleteItem("schedule", item.id)}
                    >
                      Hapus
                    </button>
                  </td>
                </tr>
              ))}

              {schedules.length === 0 && (
                <tr>
                  <td colSpan={5}>Belum ada jadwal.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <p className="guru-note">
          Catatan: jadwal ini masih tersimpan di browser Guru.
          Integrasi dengan akun Kurikulum/Admin memerlukan API dan
          database bersama.
        </p>
      </div>
    );
  }

  /* =====================================================
     NILAI
  ===================================================== */

  function renderGrades() {
    return (
      <div className="guru-card">
        <div className="guru-card-heading">
          <div>
            <h3>Rekap Nilai Siswa</h3>
            <p>Kelola nilai peserta didik (0–100).</p>
          </div>

          <button
            className="guru-button primary"
            onClick={() => openModal("grade")}
          >
            + Tambah Nilai
          </button>
        </div>

        <div className="guru-toolbar">
          <select
            value={selectedClass}
            onChange={(e) => setSelectedClass(e.target.value)}
          >
            {classes.map((item) => (
              <option key={item}>{item}</option>
            ))}
          </select>

          <span>{visibleGrades.length} data nilai</span>
        </div>

        <input
          className="guru-search"
          placeholder="Cari siswa atau mata pelajaran..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <div className="guru-table-wrap">
          <table className="guru-table">
            <thead>
              <tr>
                <th>Nama Siswa</th>
                <th>Mata Pelajaran</th>
                <th>Nilai</th>
                <th>Predikat</th>
                <th>Aksi</th>
              </tr>
            </thead>

            <tbody>
              {visibleGrades.map((item) => (
                <tr key={item.id}>
                  <td>{item.student}</td>
                  <td>{item.subject}</td>
                  <td>{item.score}</td>

                  <td>
                    {item.score >= 90
                      ? "Sangat Baik"
                      : item.score >= 80
                        ? "Baik"
                        : item.score >= 70
                          ? "Cukup"
                          : "Perlu Perbaikan"}
                  </td>

                  <td className="guru-actions">
                    <button onClick={() => openModal("grade", item)}>
                      Edit
                    </button>

                    <button
                      className="danger"
                      onClick={() => deleteItem("grade", item.id)}
                    >
                      Hapus
                    </button>
                  </td>
                </tr>
              ))}

              {visibleGrades.length === 0 && (
                <tr>
                  <td colSpan={5}>Data nilai tidak ditemukan.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    );
  }

  /* =====================================================
     KONTEN HALAMAN
  ===================================================== */

  function renderContent() {
    switch (activeMenu) {
      case "dashboard":
        return renderDashboard();

      case "kelas":
        return renderClasses();

      case "asesmen":
        return renderAssessments();

      case "projek":
        return renderProjects();

      case "jadwal":
        return renderSchedule();

      case "nilai":
        return renderGrades();

      default:
        return renderDashboard();
    }
  }

  /* =====================================================
     TAMPILAN UTAMA
  ===================================================== */

  return (
    <div className="guru-layout">
      <aside className="guru-sidebar">
        <div className="guru-brand">
          <strong>CITRA NEGARA</strong>
          <span>E-Learning System</span>
        </div>

        <nav className="guru-nav">
          {menus.map((item) => (
            <button
              key={item.id}
              type="button"
              className={`guru-nav-item ${
                activeMenu === item.id ? "active" : ""
              }`}
              onClick={() => goTo(item.id)}
            >
              <span>{item.icon}</span>
              {item.label}
            </button>
          ))}
        </nav>

        <button
          type="button"
          className="guru-logout"
          onClick={() => {
            if (window.confirm("Yakin ingin logout?")) {
              window.location.href = "/login";
            }
          }}
        >
          ⇥ Logout
        </button>
      </aside>

      <main className="guru-main">
        <header className="guru-topbar">
          <input
            className="guru-top-search"
            placeholder="Cari data di halaman..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <div className="guru-profile">
            <div className="guru-avatar">A</div>

            <div>
              <strong>Ayu Budi Lestari</strong>
              <small>Guru</small>
            </div>
          </div>
        </header>

        <section className="guru-content">
          <div className="guru-heading">
            <div>
              <h1>{pageTitles[activeMenu]}</h1>
              <p>{pageDescriptions[activeMenu]}</p>
            </div>
          </div>

          {notice && (
            <div className="guru-notice">
              {notice}
              <button onClick={() => setNotice("")}>×</button>
            </div>
          )}

          {renderContent()}
        </section>
      </main>

      {/* =====================================================
          MODAL TAMBAH / EDIT
      ===================================================== */}

      {modal && (
        <div
          className="guru-modal-overlay"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) closeModal();
          }}
        >
          <div className="guru-modal" role="dialog" aria-modal="true">
            <div className="guru-modal-header">
              <div className="guru-modal-icon">
                {modal.id === null ? "+" : "✎"}
              </div>

              <div className="guru-modal-title">
                <h2>
                  {modal.id === null ? "Tambah" : "Edit"}{" "}
                  {entityTitles[modal.entity]}
                </h2>

                <p>Lengkapi informasi berikut dengan benar.</p>
              </div>

              <button
                type="button"
                className="guru-modal-close"
                onClick={closeModal}
              >
                ×
              </button>
            </div>

            <form onSubmit={saveModal}>
              <div className="guru-modal-body">
                {entityFields[modal.entity].map((field) => (
                  <div className="guru-form-group" key={field.name}>
                    <label htmlFor={`field-${field.name}`}>
                      {field.label}
                    </label>

                    {field.options ? (
                      <select
                        id={`field-${field.name}`}
                        value={modal.values[field.name] || ""}
                        onChange={(e) =>
                          updateField(field.name, e.target.value)
                        }
                      >
                        <option value="">Pilih kelas</option>

                        {classes.map((option) => (
                          <option key={option} value={option}>
                            {option}
                          </option>
                        ))}
                      </select>
                    ) : field.multiline ? (
                      <>
                        <textarea
                          id={`field-${field.name}`}
                          placeholder={field.placeholder}
                          value={modal.values[field.name] || ""}
                          onChange={(e) =>
                            updateField(field.name, e.target.value)
                          }
                          rows={5}
                        />

                        {modal.entity === "assessment" && (
                          <small className="guru-note">
                            Pisahkan setiap soal dengan menekan Enter.
                            Bagian ini boleh dikosongkan jika kamu
                            mengunggah foto tugas.
                          </small>
                        )}
                      </>
                    ) : (
                      <input
                        id={`field-${field.name}`}
                        type={field.type || "text"}
                        placeholder={field.placeholder}
                        value={modal.values[field.name] || ""}
                        onChange={(e) =>
                          updateField(field.name, e.target.value)
                        }
                        min={field.type === "number" ? 0 : undefined}
                        max={field.type === "number" ? 100 : undefined}
                      />
                    )}
                  </div>
                ))}

                {/* UPLOAD FOTO ASESMEN */}
                {modal.entity === "assessment" && (
                  <div className="guru-form-group">
                    <label>Upload Foto Tugas / Soal</label>

                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) =>
                        handleFileUpload(e.target.files?.[0])
                      }
                    />

                    <small className="guru-note">
                      Format gambar: JPG, PNG, atau WEBP. Maksimal 1 MB.
                    </small>

                    {uploadName && (
                      <div style={{ marginTop: 12 }}>
                        <p>
                          <strong>File dipilih:</strong> {uploadName}
                        </p>

                        {uploadData && (
                          <img
                            src={uploadData}
                            alt="Pratinjau foto soal"
                            style={{
                              display: "block",
                              maxWidth: "100%",
                              maxHeight: 250,
                              objectFit: "contain",
                              marginTop: 10,
                              borderRadius: 8,
                              border: "1px solid #ddd",
                            }}
                          />
                        )}

                        <button
                          type="button"
                          className="guru-button"
                          style={{ marginTop: 10 }}
                          onClick={() => {
                            setUploadName("");
                            setUploadData("");
                          }}
                        >
                          Hapus Foto
                        </button>
                      </div>
                    )}
                  </div>
                )}

                {formError && (
                  <div className="guru-form-error">{formError}</div>
                )}
              </div>

              <div className="guru-modal-footer">
                <button
                  type="button"
                  className="guru-modal-cancel"
                  onClick={closeModal}
                >
                  Batal
                </button>

                <button type="submit" className="guru-modal-submit">
                  {modal.id === null
                    ? "Simpan Data"
                    : "Simpan Perubahan"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

/* =====================================================
   KOMPONEN STATISTIK
===================================================== */

function Stat({
  title,
  value,
  icon,
}: {
  title: string;
  value: string;
  icon: string;
}) {
  return (
    <div className="guru-stat">
      <span>{icon}</span>

      <div>
        <small>{title}</small>
        <strong>{value}</strong>
      </div>
    </div>
  );
}
