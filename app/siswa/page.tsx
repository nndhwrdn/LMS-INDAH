
"use client";

import { useState } from "react";
import "../admin/admin.css";
import "./siswa.css";

type Menu =
  | "dashboard"
  | "materi"
  | "kuis"
  | "asesmen"
  | "projek"
  | "aktivitas";

type Project = {
  id: number;
  title: string;
  description: string;
  deadline: string;
  status: "Belum Dikumpulkan" | "Sudah Dikumpulkan";
  fileName?: string;
};

type Question = {
  id: number;
  question: string;
  options: string[];
  answer: number;
};

type LearningTask = {
  id: number;
  title: string;
  description: string;
  deadline: string;
  questions: Question[];
};

type TaskType = "kuis" | "asesmen";

type Submission = {
  answers: Record<number, number>;
  score: number;
  submittedAt: string;
};

const menuItems: {
  id: Menu;
  label: string;
  icon: string;
}[] = [
  { id: "dashboard", label: "Dashboard", icon: "▦" },
  { id: "materi", label: "Materi Pembelajaran", icon: "▤" },
  { id: "kuis", label: "Kuis", icon: "✎" },
  { id: "asesmen", label: "Asesmen", icon: "▣" },
  { id: "projek", label: "Projek", icon: "⇧" },
  { id: "aktivitas", label: "Aktivitas Saya", icon: "◷" },
];

const initialActivities = [
  {
    icon: "✓",
    title: "Kuis Matematika",
    description: "Kamu telah menyelesaikan kuis Matematika",
    time: "Hari ini",
    status: "Selesai",
  },
  {
    icon: "⇧",
    title: "Tugas Bahasa Indonesia",
    description: "File tugas berhasil dikirim",
    time: "Kemarin",
    status: "Menunggu Penilaian",
  },
  {
    icon: "▤",
    title: "Materi Pemrograman Web",
    description: "Kamu telah membuka materi pembelajaran",
    time: "2 hari yang lalu",
    status: "Dibaca",
  },
];

const materials = [
  {
    id: 1,
    title: "Pemrograman Web",
    description: "Materi dasar HTML, CSS, dan JavaScript.",
    teacher: "Guru Produktif",
  },
  {
    id: 2,
    title: "Basis Data",
    description: "Pengenalan database dan pengolahan data.",
    teacher: "Guru Produktif",
  },
  {
    id: 3,
    title: "Pemrograman Berorientasi Objek",
    description: "Konsep dasar pemrograman berbasis objek.",
    teacher: "Guru Produktif",
  },
];

const quizzes: LearningTask[] = [
  {
    id: 1,
    title: "Kuis Matematika",
    description: "Kuis materi pembelajaran Matematika.",
    deadline: "20 Desember 2026",
    questions: [
      {
        id: 1,
        question: "Berapakah hasil dari 12 × 5?",
        options: ["50", "55", "60", "65"],
        answer: 2,
      },
      {
        id: 2,
        question: "Berapakah hasil dari 100 ÷ 4?",
        options: ["20", "25", "30", "40"],
        answer: 1,
      },
      {
        id: 3,
        question: "Hasil dari 15 + 27 adalah ...",
        options: ["32", "40", "42", "45"],
        answer: 2,
      },
      {
        id: 4,
        question: "Berapakah hasil dari 9 × 8?",
        options: ["64", "72", "81", "89"],
        answer: 1,
      },
      {
        id: 5,
        question: "Hasil dari 50 - 18 adalah ...",
        options: ["22", "28", "32", "38"],
        answer: 2,
      },
    ],
  },
  {
    id: 2,
    title: "Kuis Pemrograman Web",
    description: "Kuis dasar HTML dan CSS.",
    deadline: "22 Desember 2026",
    questions: [
      {
        id: 1,
        question: "Apa kepanjangan dari HTML?",
        options: [
          "Hyper Text Markup Language",
          "High Text Machine Language",
          "Hyper Tool Multi Language",
          "Home Text Markup Language",
        ],
        answer: 0,
      },
      {
        id: 2,
        question: "Tag HTML untuk membuat paragraf adalah ...",
        options: ["<h1>", "<p>", "<div>", "<br>"],
        answer: 1,
      },
      {
        id: 3,
        question: "CSS digunakan untuk ...",
        options: [
          "Mengelola database",
          "Mengatur tampilan halaman web",
          "Membuat server",
          "Menghapus file",
        ],
        answer: 1,
      },
      {
        id: 4,
        question: "Properti CSS untuk mengubah warna teks adalah ...",
        options: ["background", "font-size", "color", "margin"],
        answer: 2,
      },
      {
        id: 5,
        question: "Tag untuk membuat tautan pada HTML adalah ...",
        options: ["<a>", "<img>", "<linker>", "<button>"],
        answer: 0,
      },
    ],
  },
];

const assessments: LearningTask[] = [
  {
    id: 1,
    title: "Asesmen Matematika",
    description: "Asesmen pemahaman materi Matematika.",
    deadline: "23 Desember 2026",
    questions: [
      {
        id: 1,
        question: "Berapakah hasil dari 7²?",
        options: ["14", "21", "49", "77"],
        answer: 2,
      },
      {
        id: 2,
        question: "Hasil dari 144 ÷ 12 adalah ...",
        options: ["10", "11", "12", "14"],
        answer: 2,
      },
      {
        id: 3,
        question: "Berapakah nilai dari 25 × 4?",
        options: ["75", "90", "100", "125"],
        answer: 2,
      },
      {
        id: 4,
        question: "Hasil dari 200 - 75 adalah ...",
        options: ["115", "120", "125", "135"],
        answer: 2,
      },
      {
        id: 5,
        question: "Berapakah hasil dari 81 ÷ 9?",
        options: ["7", "8", "9", "10"],
        answer: 2,
      },
    ],
  },
  {
    id: 2,
    title: "Asesmen Produktif",
    description: "Asesmen kompetensi keahlian.",
    deadline: "25 Desember 2026",
    questions: [
      {
        id: 1,
        question: "Apa fungsi utama database?",
        options: [
          "Mengolah gambar",
          "Menyimpan dan mengelola data",
          "Mengatur tampilan",
          "Menjalankan browser",
        ],
        answer: 1,
      },
      {
        id: 2,
        question: "Bahasa yang digunakan untuk mengatur tampilan web adalah ...",
        options: ["HTML", "CSS", "SQL", "PHP"],
        answer: 1,
      },
      {
        id: 3,
        question: "Perintah SQL untuk mengambil data adalah ...",
        options: ["INSERT", "DELETE", "SELECT", "UPDATE"],
        answer: 2,
      },
      {
        id: 4,
        question: "JavaScript umumnya digunakan untuk ...",
        options: [
          "Membuat interaksi pada halaman web",
          "Mengatur kabel jaringan",
          "Mengganti sistem operasi",
          "Mencetak dokumen",
        ],
        answer: 0,
      },
      {
        id: 5,
        question: "Kepanjangan dari CSS adalah ...",
        options: [
          "Computer Style System",
          "Cascading Style Sheets",
          "Creative System Software",
          "Colorful Style Script",
        ],
        answer: 1,
      },
    ],
  },
];

const initialProjects: Project[] = [
  {
    id: 1,
    title: "Website Sekolah",
    description:
      "Buat sebuah website sederhana yang menampilkan informasi sekolah menggunakan HTML dan CSS.",
    deadline: "20 Desember 2026",
    status: "Belum Dikumpulkan",
  },
  {
    id: 2,
    title: "Desain UI Aplikasi",
    description:
      "Buat desain antarmuka aplikasi sederhana sesuai kreativitas masing-masing.",
    deadline: "23 Desember 2026",
    status: "Belum Dikumpulkan",
  },
  {
    id: 3,
    title: "Database Siswa",
    description:
      "Buat rancangan database sederhana untuk mengelola data siswa.",
    deadline: "25 Desember 2026",
    status: "Sudah Dikumpulkan",
    fileName: "database-siswa.pdf",
  },
];

export default function SiswaPage() {
  const [activeMenu, setActiveMenu] = useState<Menu>("dashboard");
  const [search, setSearch] = useState("");

  const [projects, setProjects] = useState<Project[]>(initialProjects);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [showUpload, setShowUpload] = useState(false);

  const [selectedTask, setSelectedTask] = useState<{
    type: TaskType;
    task: LearningTask;
  } | null>(null);

  const [selectedAnswers, setSelectedAnswers] = useState<
    Record<number, number>
  >({});

  const [submissions, setSubmissions] = useState<
    Record<string, Submission>
  >({});

  const [notice, setNotice] = useState("");

  const [activities, setActivities] = useState(initialActivities);

  const pageTitles: Record<Menu, string> = {
    dashboard: "SELAMAT DATANG, SISWA!",
    materi: "Materi Pembelajaran",
    kuis: "Kuis",
    asesmen: "Asesmen",
    projek: "Projek",
    aktivitas: "Aktivitas Saya",
  };

  const pageSubtitles: Record<Menu, string> = {
    dashboard: "Selamat belajar di E-Learning Citra Negara.",
    materi: "Lihat materi pembelajaran yang diberikan oleh guru.",
    kuis: "Kerjakan kuis yang telah diberikan oleh guru.",
    asesmen: "Lihat dan kerjakan asesmen pembelajaran.",
    projek: "Lihat detail projek dan kumpulkan tugas kamu.",
    aktivitas: "Pantau riwayat dan bukti aktivitas belajar kamu.",
  };

  const filteredActivities = activities.filter((item) =>
    `${item.title} ${item.description}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  const filteredMaterials = materials.filter((item) =>
    `${item.title} ${item.description}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  const filteredQuizzes = quizzes.filter((item) =>
    `${item.title} ${item.description}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  const filteredAssessments = assessments.filter((item) =>
    `${item.title} ${item.description}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  const filteredProjects = projects.filter((item) =>
    `${item.title} ${item.description}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  const pendingProjects = projects.filter(
    (item) => item.status === "Belum Dikumpulkan"
  ).length;

  const completedTasks = Object.keys(submissions).length;

  function getTaskKey(type: TaskType, id: number) {
    return `${type}-${id}`;
  }

  function changeMenu(menu: Menu) {
    setActiveMenu(menu);
    setSearch("");
    setSelectedProject(null);
    setSelectedFile(null);
    setShowUpload(false);
    setSelectedTask(null);
    setSelectedAnswers({});
    setNotice("");
  }

  function openTask(type: TaskType, task: LearningTask) {
    setSelectedTask({ type, task });
    setSelectedAnswers({});
    setNotice("");
  }

  function handleTaskSubmit() {
    if (!selectedTask) return;

    const { type, task } = selectedTask;
    const allAnswered = task.questions.every(
      (question) => selectedAnswers[question.id] !== undefined
    );

    if (!allAnswered) {
      setNotice("Silakan jawab semua pertanyaan sebelum mengumpulkan.");
      return;
    }

    const correctAnswers = task.questions.filter(
      (question) => selectedAnswers[question.id] === question.answer
    ).length;

    const score = Math.round(
      (correctAnswers / task.questions.length) * 100
    );

    const key = getTaskKey(type, task.id);

    setSubmissions((previous) => ({
      ...previous,
      [key]: {
        answers: { ...selectedAnswers },
        score,
        submittedAt: new Date().toLocaleString("id-ID"),
      },
    }));

    setActivities((previous) => [
      {
        icon: "✓",
        title: task.title,
        description: `Kamu telah mengumpulkan ${type}. Nilai: ${score}`,
        time: "Baru saja",
        status: "Selesai",
      },
      ...previous,
    ]);

    setNotice("");
  }

  function handleUpload(projectId: number) {
    if (!selectedFile) {
      setNotice("Silakan pilih file terlebih dahulu.");
      return;
    }

    setProjects((previous) =>
      previous.map((project) =>
        project.id === projectId
          ? {
              ...project,
              status: "Sudah Dikumpulkan",
              fileName: selectedFile.name,
            }
          : project
      )
    );

    setNotice("File berhasil dipilih dan status pengumpulan diperbarui.");
    setSelectedProject(null);
    setSelectedFile(null);
    setShowUpload(false);
  }

  function renderTaskList(type: TaskType) {
    const taskList = type === "kuis" ? filteredQuizzes : filteredAssessments;
    const title = type === "kuis" ? "Daftar Kuis" : "Daftar Asesmen";

    return (
      <div className="panel student-list">
        <div className="panel-header">
          <div>
            <h3>{title}</h3>
            <p>
              {type === "kuis"
                ? "Kuis pembelajaran yang diberikan oleh guru."
                : "Asesmen pembelajaran yang tersedia."}
            </p>
          </div>
        </div>

        {taskList.map((item) => {
          const key = getTaskKey(type, item.id);
          const submission = submissions[key];

          return (
            <div className="student-list-item" key={item.id}>
              <div className="student-list-info">
                <div className="student-list-icon">
                  {type === "kuis" ? "✎" : "▣"}
                </div>

                <div>
                  <strong>{item.title}</strong>
                  <p>{item.description}</p>
                  <small>Batas waktu: {item.deadline}</small>
                  {submission && (
                    <small className="student-task-score">
                      Nilai: {submission.score}
                    </small>
                  )}
                </div>
              </div>

              <div className="student-project-actions">
                <span className="student-status">
                  {submission ? "Sudah Dikerjakan" : "Tersedia"}
                </span>

                <button
                  className="student-button"
                  onClick={() => openTask(type, item)}
                >
                  {submission ? "Lihat Hasil" : "Lihat Detail"}
                </button>
              </div>
            </div>
          );
        })}

        {taskList.length === 0 && <EmptyResult />}
      </div>
    );
  }

  function renderTaskDetail() {
    if (!selectedTask) return null;

    const { type, task } = selectedTask;
    const key = getTaskKey(type, task.id);
    const submission = submissions[key];
    const taskLabel = type === "kuis" ? "Kuis" : "Asesmen";

    return (
      <div className="panel student-list">
        <div className="student-task-detail">
          <button
            className="student-back-button"
            onClick={() => {
              setSelectedTask(null);
              setSelectedAnswers({});
              setNotice("");
            }}
          >
            ← Kembali ke Daftar {taskLabel}
          </button>

          <div className="student-task-heading">
            <div>
              <span className="student-task-label">{taskLabel}</span>
              <h3>{task.title}</h3>
              <p>{task.description}</p>
            </div>

            <span className="student-status">
              {submission ? "Sudah Dikerjakan" : "Belum Dikerjakan"}
            </span>
          </div>

          <div className="student-project-meta">
            <span>Batas Pengerjaan</span>
            <strong>{task.deadline}</strong>
          </div>

          <div className="student-project-meta">
            <span>Jumlah Soal</span>
            <strong>{task.questions.length} Pertanyaan</strong>
          </div>

          {submission ? (
            <div className="student-task-result">
              <div className="student-task-result-icon">✓</div>
              <h3>Jawaban Berhasil Dikumpulkan!</h3>
              <p>Berikut hasil pengerjaan {taskLabel.toLowerCase()} kamu.</p>

              <div className="student-task-score-box">
                <span>Nilai Akhir</span>
                <strong>{submission.score}</strong>
                <small>
                  {task.questions.filter(
                    (question) =>
                      submission.answers[question.id] === question.answer
                  ).length}{" "}
                  dari {task.questions.length} jawaban benar
                </small>
              </div>

              <div className="student-project-meta">
                <span>Waktu Pengumpulan</span>
                <strong>{submission.submittedAt}</strong>
              </div>

              <h4 className="student-answer-review-title">
                Pembahasan Jawaban
              </h4>

              {task.questions.map((question, index) => {
                const isCorrect =
                  submission.answers[question.id] === question.answer;

                return (
                  <div
                    className="student-question-card"
                    key={question.id}
                  >
                    <div className="student-question-top">
                      <strong>Pertanyaan {index + 1}</strong>
                      <span className={isCorrect ? "answer-correct" : "answer-wrong"}>
                        {isCorrect ? "Benar" : "Kurang tepat"}
                      </span>
                    </div>

                    <p>{question.question}</p>

                    <div className="student-answer-review">
                      Jawaban kamu:{" "}
                      <strong>
                        {question.options[submission.answers[question.id]]}
                      </strong>
                    </div>

                    {!isCorrect && (
                      <div className="student-correct-answer">
                        Jawaban benar:{" "}
                        <strong>{question.options[question.answer]}</strong>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          ) : (
            <>
              <div className="student-task-instruction">
                <strong>Petunjuk Pengerjaan</strong>
                <p>
                  Pilih satu jawaban yang paling tepat pada setiap pertanyaan.
                  Pastikan semua pertanyaan sudah dijawab sebelum mengumpulkan.
                </p>
              </div>

              {notice && (
                <div className="student-notice">{notice}</div>
              )}

              <div className="student-question-list">
                {task.questions.map((question, index) => (
                  <div
                    className="student-question-card"
                    key={question.id}
                  >
                    <strong className="student-question-number">
                      Pertanyaan {index + 1}
                    </strong>

                    <p>{question.question}</p>

                    <div className="student-answer-options">
                      {question.options.map((option, optionIndex) => (
                        <label
                          className={`student-answer-option ${
                            selectedAnswers[question.id] === optionIndex
                              ? "selected"
                              : ""
                          }`}
                          key={optionIndex}
                        >
                          <input
                            type="radio"
                            name={`question-${type}-${task.id}-${question.id}`}
                            checked={
                              selectedAnswers[question.id] === optionIndex
                            }
                            onChange={() => {
                              setSelectedAnswers((previous) => ({
                                ...previous,
                                [question.id]: optionIndex,
                              }));
                              setNotice("");
                            }}
                          />

                          <span className="student-option-letter">
                            {String.fromCharCode(65 + optionIndex)}
                          </span>

                          <span>{option}</span>
                        </label>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              <div className="student-task-submit-area">
                <p>
                  {Object.keys(selectedAnswers).length} dari{" "}
                  {task.questions.length} pertanyaan telah dijawab.
                </p>

                <button
                  className="student-button"
                  onClick={handleTaskSubmit}
                >
                  Kumpulkan Jawaban
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="admin-layout">
      {/* SIDEBAR */}
      <aside className="admin-sidebar">
        <div className="brand">
          <div className="brand-title">CITRA NEGARA</div>
          <div className="brand-subtitle">E-Learning System</div>
        </div>

        <nav className="sidebar-menu">
          {menuItems.map((item) => (
            <button
              key={item.id}
              className={`sidebar-item ${
                activeMenu === item.id ? "active" : ""
              }`}
              onClick={() => changeMenu(item.id)}
            >
              <span className="admin-menu-icon">{item.icon}</span>
              <span>{item.label}</span>
            </button>
          ))}
        </nav>

        <button
          className="logout-button"
          onClick={() => {
            window.location.href = "/login";
          }}
        >
          <span className="sidebar-icon">⇥</span>
          Logout
        </button>
      </aside>

      {/* MAIN */}
      <main className="admin-main">
        {/* TOPBAR */}
        <header className="admin-topbar">
          <div className="search-box">
            <span>⌕</span>
            <input
              type="text"
              placeholder="Cari..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <div className="topbar-right">
            <div className="admin-profile">
              <div className="profile-avatar">S</div>
              <div>
                <strong>Siswa</strong>
                <small>Peserta Didik</small>
              </div>
            </div>
          </div>
        </header>

        {/* CONTENT */}
        <section className="content">
          <div className="page-heading">
            <div>
              <h1>{pageTitles[activeMenu]}</h1>
              <p>{pageSubtitles[activeMenu]}</p>
            </div>
          </div>

          {/* DASHBOARD */}
          {activeMenu === "dashboard" && (
            <>
              <div className="stats-grid">
                <StatCard
                  icon="▤"
                  title="Materi Tersedia"
                  value="12"
                />

                <StatCard
                  icon="✎"
                  title="Kuis Tersedia"
                  value={String(quizzes.length)}
                />

                <StatCard
                  icon="▣"
                  title="Tugas Belum Dikumpulkan"
                  value={String(pendingProjects)}
                />

                <StatCard
                  icon="✓"
                  title="Aktivitas Selesai"
                  value={String(8 + completedTasks)}
                />
              </div>

              <div className="panel dashboard-data-panel">
                <div className="panel-header">
                  <div>
                    <h3>Aktivitas Terbaru</h3>
                    <p>Riwayat aktivitas pembelajaran kamu.</p>
                  </div>

                  <span className="live">● Terbaru</span>
                </div>

                <div className="dashboard-data-list">
                  {filteredActivities.map((item, index) => (
                    <div className="activity-item" key={index}>
                      <div className="activity-icon">{item.icon}</div>

                      <div className="activity-text">
                        <div>
                          <strong>{item.title}</strong>{" "}
                          <span>{item.description}</span>
                        </div>
                        <small>{item.time}</small>
                      </div>

                      <span className="student-status">{item.status}</span>
                    </div>
                  ))}

                  {filteredActivities.length === 0 && <EmptyResult />}
                </div>
              </div>

              <div className="panel student-info-panel">
                <h3>Informasi Pembelajaran</h3>
                <p>
                  Jangan lupa periksa materi, kuis, asesmen, dan projek yang
                  diberikan oleh guru.
                </p>
              </div>
            </>
          )}

          {/* MATERI */}
          {activeMenu === "materi" && (
            <div className="panel student-list">
              <div className="panel-header">
                <div>
                  <h3>Daftar Materi Pembelajaran</h3>
                  <p>Materi yang tersedia untuk dipelajari.</p>
                </div>
              </div>

              {filteredMaterials.map((item) => (
                <div className="student-list-item" key={item.id}>
                  <div className="student-list-info">
                    <div className="student-list-icon">▤</div>
                    <div>
                      <strong>{item.title}</strong>
                      <p>{item.description}</p>
                      <small>{item.teacher}</small>
                    </div>
                  </div>

                  <span className="student-status">Tersedia</span>
                </div>
              ))}

              {filteredMaterials.length === 0 && <EmptyResult />}
            </div>
          )}

          {/* KUIS */}
          {activeMenu === "kuis" &&
            (selectedTask ? renderTaskDetail() : renderTaskList("kuis"))}

          {/* ASESMEN */}
          {activeMenu === "asesmen" &&
            (selectedTask ? renderTaskDetail() : renderTaskList("asesmen"))}

          {/* PROJEK DAN PENGUMPULAN TUGAS */}
          {activeMenu === "projek" && (
            <div className="panel student-list">
              <div className="panel-header">
                <div>
                  <h3>Daftar Projek</h3>
                  <p>
                    Lihat instruksi dan kumpulkan hasil projek kamu.
                  </p>
                </div>

                <span className="live">
                  {pendingProjects} Belum Dikumpulkan
                </span>
              </div>

              {notice && <div className="student-notice">{notice}</div>}

              {selectedProject ? (
                <div className="student-project-detail">
                  <button
                    className="student-back-button"
                    onClick={() => {
                      setSelectedProject(null);
                      setSelectedFile(null);
                      setShowUpload(false);
                      setNotice("");
                    }}
                  >
                    ← Kembali ke Daftar Projek
                  </button>

                  <h3>{selectedProject.title}</h3>

                  <p>{selectedProject.description}</p>

                  <div className="student-project-meta">
                    <span>Batas Pengumpulan</span>
                    <strong>{selectedProject.deadline}</strong>
                  </div>

                  <div className="student-project-meta">
                    <span>Status</span>
                    <span className="student-status">
                      {selectedProject.status}
                    </span>
                  </div>

                  {selectedProject.status === "Sudah Dikumpulkan" ? (
                    <div className="student-upload-area">
                      <h4>Projek Sudah Dikumpulkan</h4>
                      <p>
                        File: {selectedProject.fileName || "Tidak tersedia"}
                      </p>
                    </div>
                  ) : (
                    <div className="student-upload-area">
                      <h4>Pengumpulan Projek</h4>
                      <p>
                        Pilih file hasil pengerjaan projek kamu.
                      </p>

                      <input
                        type="file"
                        accept=".pdf,.doc,.docx,.zip,.rar,.jpg,.jpeg,.png"
                        onChange={(e) => {
                          setSelectedFile(e.target.files?.[0] || null);
                          setNotice("");
                        }}
                      />

                      {selectedFile && (
                        <p className="student-selected-file">
                          File dipilih: {selectedFile.name}
                        </p>
                      )}

                      <button
                        className="student-button"
                        onClick={() => {
                          if (!selectedFile) {
                            setNotice("Silakan pilih file terlebih dahulu.");
                            return;
                          }
                          setShowUpload(true);
                          setNotice("");
                        }}
                      >
                        Kumpulkan Projek
                      </button>

                      {showUpload && (
                        <div className="student-confirm-upload">
                          <p>
                            Apakah kamu yakin ingin mengumpulkan file ini?
                          </p>

                          <button
                            className="student-button"
                            onClick={() => handleUpload(selectedProject.id)}
                          >
                            Ya, Kumpulkan
                          </button>

                          <button
                            className="student-cancel-button"
                            onClick={() => setShowUpload(false)}
                          >
                            Batal
                          </button>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              ) : (
                <>
                  {filteredProjects.map((item) => (
                    <div className="student-list-item" key={item.id}>
                      <div className="student-list-info">
                        <div className="student-list-icon">⇧</div>

                        <div>
                          <strong>{item.title}</strong>
                          <p>{item.description}</p>
                          <small>
                            Batas pengumpulan: {item.deadline}
                          </small>
                        </div>
                      </div>

                      <div className="student-project-actions">
                        <span className="student-status">{item.status}</span>

                        <button
                          className="student-button"
                          onClick={() => {
                            setSelectedProject(item);
                            setNotice("");
                          }}
                        >
                          Lihat Detail
                        </button>
                      </div>
                    </div>
                  ))}

                  {filteredProjects.length === 0 && <EmptyResult />}
                </>
              )}
            </div>
          )}

          {/* AKTIVITAS */}
          {activeMenu === "aktivitas" && (
            <div className="panel dashboard-data-panel">
              <div className="panel-header">
                <div>
                  <h3>Riwayat Aktivitas Saya</h3>
                  <p>Semua aktivitas pembelajaran kamu.</p>
                </div>
              </div>

              <div className="dashboard-data-list">
                {filteredActivities.map((item, index) => (
                  <div className="activity-item" key={index}>
                    <div className="activity-icon">{item.icon}</div>

                    <div className="activity-text">
                      <div>
                        <strong>{item.title}</strong>{" "}
                        <span>{item.description}</span>
                      </div>
                      <small>{item.time}</small>
                    </div>

                    <span className="student-status">{item.status}</span>
                  </div>
                ))}

                {filteredActivities.length === 0 && <EmptyResult />}
              </div>
            </div>
          )}
        </section>
      </main>
    </div>
  );
}

function StatCard({
  icon,
  title,
  value,
}: {
  icon: string;
  title: string;
  value: string;
}) {
  return (
    <div className="stat-card">
      <div className="stat-icon">{icon}</div>

      <div>
        <span>{title}</span>
        <strong>{value}</strong>
      </div>
    </div>
  );
}

function EmptyResult() {
  return (
    <div className="student-empty-result">
      <p>Data tidak ditemukan.</p>
    </div>
  );
}
