
"use client";

import { useState , useEffect } from "react";
import "./admin.css";

type Menu =
  | "dashboard"
  | "akademik"
  | "siswa"
  | "pengguna"
  | "aktivitas"
  | "rekap";

type RowData = {
  id: number;
  [key: string]: string | number;
};

const menuItems: { id: Menu; label: string; icon: string }[] = [
  { id: "dashboard", label: "Dashboard", icon: "▦" },
  { id: "akademik", label: "Manajemen Akademik", icon: "▤" },
  { id: "siswa", label: "Manajemen Siswa & Kelas", icon: "♙" },
  { id: "pengguna", label: "Manajemen Pengguna", icon: "♧" },
  { id: "aktivitas", label: "Aktivitas Guru", icon: "◷" },
  { id: "rekap", label: "Rekap Aktivitas", icon: "▥" },
];

export default function AdminPage() {
  const [activeMenu, setActiveMenu] = useState<Menu>("dashboard");

  const [search, setSearch] = useState("");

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
              onClick={() => {
                setActiveMenu(item.id);
                setSearch("");
              }}
            >
              <span className="admin-menu-icon">{item.icon}</span>
              <span>{item.label}</span>
            </button>
          ))}
        </nav>

        <button
          className="logout-button"
          onClick={() => (window.location.href = "/login")}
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
              <div className="profile-avatar">A</div>
              <div>
                <strong>Axel</strong>
                <small>Administrator</small>
              </div>
            </div>
          </div>

        </header>

        {/* CONTENT */}
        {activeMenu === "dashboard" && <Dashboard />}

        {activeMenu === "akademik" && (
          <Akademik search={search} />
        )}

        {activeMenu === "siswa" && (
          <SiswaKelas search={search} />
        )}

        {activeMenu === "pengguna" && (
          <ManajemenPengguna search={search} />
        )}

        {activeMenu === "aktivitas" && (
          <AktivitasGuru />
        )}

        {activeMenu === "rekap" && (
          <RekapAktivitas />
        )}

      </main>
    </div>
  );
}

/* =====================================================
   DASHBOARD
===================================================== */

function Dashboard() {
  const activities = [
    {
      icon: "▤",
      title: "Bambang Haryadi",
      description: "Mengunggah materi Matematika",
      time: "10 menit yang lalu",
    },
    {
      icon: "✎",
      title: "Siti Dahlia",
      description: "Membuat Quiz Bahasa Inggris",
      time: "30 menit yang lalu",
    },
    {
      icon: "✓",
      title: "Rudi Khoirudin",
      description: "Menyelesaikan penilaian tugas",
      time: "1 jam yang lalu",
    },
    {
      icon: "▣",
      title: "Yudi Haryono",
      description: "Membuat ujian baru",
      time: "2 jam yang lalu",
    },
  ];

  return (
    <section className="content">

      <PageTitle
        title="SELAMAT DATANG, ADMIN!"
        subtitle="Kelola dan pantau aktivitas E-Learning Citra Negara."
      />

      <div className="stats-grid">
        <StatCard icon="♙" title="Total Guru" value="124" />
        <StatCard icon="♧" title="Total Siswa" value="1,482" />
        <StatCard icon="▤" title="Total Kelas" value="36" />
        <StatCard icon="▥" title="Total Mapel" value="48" />
      </div>

      <div className="panel dashboard-data-panel">

        <div className="panel-header">
          <div>
            <h3>Aktivitas Terbaru</h3>
            <p>Aktivitas terbaru pengguna E-Learning.</p>
          </div>

          <span className="live">● Terbaru</span>
        </div>

        <div className="dashboard-data-list">
          {activities.map((item, index) => (
            <div className="activity-item" key={index}>

              <div className="activity-icon">
                {item.icon}
              </div>

              <div className="activity-text">
                <div>
                  <strong>{item.title}</strong>{" "}
                  <span>{item.description}</span>
                </div>

                <small>{item.time}</small>
              </div>

            </div>
          ))}
        </div>

      </div>

    </section>
  );
}

/* =====================================================
   MANAJEMEN AKADEMIK
===================================================== */

function Akademik({ search }: { search: string }) {
  const [tab, setTab] = useState("mapel");

  return (
    <section className="content">

      <PageTitle
        title="Manajemen Akademik"
        subtitle="Kelola data akademik sekolah."
      />

      <div className="tabs">
        <button
          className={tab === "mapel" ? "tab-active" : ""}
          onClick={() => setTab("mapel")}
        >
          Mata Pelajaran
        </button>

        <button
          className={tab === "tahun" ? "tab-active" : ""}
          onClick={() => setTab("tahun")}
        >
          Tahun Ajaran
        </button>

        <button
          className={tab === "semester" ? "tab-active" : ""}
          onClick={() => setTab("semester")}
        >
          Semester
        </button>
      </div>

      {tab === "mapel" && (
        <DataManager
          title="Data Mata Pelajaran"
          subtitle="Kelola mata pelajaran yang tersedia di sekolah."
          addLabel="Tambah Mapel"
          search={search}
          columns={["Nama Mata Pelajaran", "Kode Mapel", "Guru Pengampu"]}
          initialData={[
            {
              id: 1,
              "Nama Mata Pelajaran": "Matematika",
              "Kode Mapel": "MTK001",
              "Guru Pengampu": "Suci Indah Sari",
            },
            {
              id: 2,
              "Nama Mata Pelajaran": "Bahasa Indonesia",
              "Kode Mapel": "BIN001",
              "Guru Pengampu": "Ahmad Hidayat",
            },
            {
              id: 3,
              "Nama Mata Pelajaran": "Pemrograman Web",
              "Kode Mapel": "PPLG001",
              "Guru Pengampu": "Budi Pratama",
            },
          ]}
        />
      )}

      {tab === "tahun" && (
        <DataManager
          title="Data Tahun Ajaran"
          subtitle="Kelola periode tahun ajaran sekolah."
          addLabel="Tambah Tahun Ajaran"
          search={search}
          columns={["Tahun Ajaran", "Tanggal Mulai", "Tanggal Selesai", "Status"]}
          initialData={[
            {
              id: 1,
              "Tahun Ajaran": "2025/2026",
              "Tanggal Mulai": "14 Juli 2025",
              "Tanggal Selesai": "20 Juni 2026",
              Status: "Selesai",
            },
            {
              id: 2,
              "Tahun Ajaran": "2026/2027",
              "Tanggal Mulai": "13 Juli 2026",
              "Tanggal Selesai": "19 Juni 2027",
              Status: "Aktif",
            },
          ]}
        />
      )}

      {tab === "semester" && (
        <DataManager
          title="Data Semester"
          subtitle="Kelola semester pembelajaran."
          addLabel="Tambah Semester"
          search={search}
          columns={["Nama Semester", "Tahun Ajaran", "Status"]}
          initialData={[
            {
              id: 1,
              "Nama Semester": "Ganjil",
              "Tahun Ajaran": "2026/2027",
              Status: "Selesai",
            },
            {
              id: 2,
              "Nama Semester": "Genap",
              "Tahun Ajaran": "2026/2027",
              Status: "Aktif",
            },
          ]}
        />
      )}

    </section>
  );
}

/* =====================================================
   MANAJEMEN SISWA & KELAS
===================================================== */

function SiswaKelas({ search }: { search: string }) {
  const [tab, setTab] = useState("siswa");

  return (
    <section className="content">

      <PageTitle
        title="Manajemen Siswa & Kelas"
        subtitle="Kelola data siswa dan kelas sekolah."
      />

      <div className="stats-grid">
        <StatCard icon="♧" title="Total Siswa" value="1,482" />
        <StatCard icon="▤" title="Total Kelas" value="36" />
      </div>

      <div className="tabs">
        <button
          className={tab === "siswa" ? "tab-active" : ""}
          onClick={() => setTab("siswa")}
        >
          Data Siswa
        </button>

        <button
          className={tab === "kelas" ? "tab-active" : ""}
          onClick={() => setTab("kelas")}
        >
          Data Kelas
        </button>
      </div>

      {tab === "siswa" && (
        <DataManager
          title="Daftar Siswa"
          subtitle="Kelola informasi siswa."
          addLabel="Tambah Siswa"
          search={search}
          columns={["NISN", "Nama Siswa", "Kelas", "Status"]}
          initialData={[
            {
              id: 1,
              NISN: "0012345678",
              "Nama Siswa": "Ahmad Al-Ghifari",
              Kelas: "XII PPLG 1",
              Status: "Aktif",
            },
            {
              id: 2,
              NISN: "0087654321",
              "Nama Siswa": "Bella Safira",
              Kelas: "XI PPLG 2",
              Status: "Aktif",
            },
            {
              id: 3,
              NISN: "0054321678",
              "Nama Siswa": "Citra Putri",
              Kelas: "X PPLG 1",
              Status: "Aktif",
            },
          ]}
        />
      )}

      {tab === "kelas" && (
        <DataManager
          title="Daftar Kelas"
          subtitle="Kelola informasi kelas dan wali kelas."
          addLabel="Tambah Kelas"
          search={search}
          columns={["Nama Kelas", "Tingkat", "Wali Kelas", "Jumlah Siswa"]}
          initialData={[
            {
              id: 1,
              "Nama Kelas": "X PPLG 1",
              Tingkat: "X",
              "Wali Kelas": "Suci Indah Sari",
              "Jumlah Siswa": "32",
            },
            {
              id: 2,
              "Nama Kelas": "XI PPLG 1",
              Tingkat: "XI",
              "Wali Kelas": "Budi Pratama",
              "Jumlah Siswa": "30",
            },
            {
              id: 3,
              "Nama Kelas": "XII PPLG 1",
              Tingkat: "XII",
              "Wali Kelas": "Ahmad Hidayat",
              "Jumlah Siswa": "34",
            },
          ]}
        />
      )}

    </section>
  );
}

/* =====================================================
   MANAJEMEN PENGGUNA
===================================================== */

function ManajemenPengguna({ search }: { search: string }) {
  return (
    <section className="content">

      <PageTitle
        title="Manajemen Pengguna"
        subtitle="Kelola akun dan hak akses pengguna E-Learning."
      />

      <div className="stats-grid">
        <StatCard icon="♙" title="Guru" value="124" />
        <StatCard icon="♧" title="Siswa" value="1,482" />
        <StatCard icon="▣" title="Administrator" value="5" />
        <StatCard icon="♧" title="Kepsek & Waka" value="8" />
      </div>

      <DataManager
        title="Daftar Pengguna"
        subtitle="Tambah, edit, dan hapus akun pengguna."
        addLabel="Tambah Pengguna"
        search={search}
        columns={["Nama Lengkap", "Email", "Role", "Status"]}
        initialData={[
          {
            id: 1,
            "Nama Lengkap": "Suci Indah Sari",
            Email: "suci@citraneagara.sch.id",
            Role: "GURU",
            Status: "Aktif",
          },
          {
            id: 2,
            "Nama Lengkap": "Alvairani Jasmine",
            Email: "alvairani@citraneagara.sch.id",
            Role: "MURID",
            Status: "Aktif",
          },
          {
            id: 3,
            "Nama Lengkap": "Chantique Putri",
            Email: "chantique@citraneagara.sch.id",
            Role: "KEPSEK",
            Status: "Aktif",
          },
          {
            id: 4,
            "Nama Lengkap": "Axel",
            Email: "admin@citraneagara.sch.id",
            Role: "ADMIN",
            Status: "Aktif",
          },
          {
            id: 5,
            "Nama Lengkap": "Budi Pratama",
            Email: "budi@citraneagara.sch.id",
            Role: "WAKAKURI",
            Status: "Aktif",
          },
        ]}
      />

    </section>
  );
}

/* =====================================================
   AKTIVITAS GURU
===================================================== */

function AktivitasGuru() {
  const activities = [
    ["Bambang Haryadi", "Upload Materi", "Matematika", "10 Menit Lalu"],
    ["Siti Dahlia", "Membuat Quiz", "Bahasa Inggris", "30 Menit Lalu"],
    ["Rudi Khoirudin", "Menilai Tugas", "Pemrograman Web", "1 Jam Lalu"],
    ["Yudi Haryono", "Membuat Ujian", "Basis Data", "2 Jam Lalu"],
    ["Sarah Wijaya", "Upload Materi", "Fisika", "3 Jam Lalu"],
  ];

  return (
    <section className="content">

      <PageTitle
        title="Aktivitas Guru"
        subtitle="Pantau aktivitas guru dalam menggunakan E-Learning."
      />

      <div className="stats-grid">
        <StatCard icon="▤" title="Materi Diunggah" value="1,284" />
        <StatCard icon="✎" title="Quiz Dibuat" value="456" />
        <StatCard icon="▣" title="Ujian Dibuat" value="82" />
        <StatCard icon="◷" title="Belum Dinilai" value="12" />
      </div>

      <div className="table-card">

        <div className="section-title">
          <h3>Log Aktivitas Guru</h3>
          <span className="live">● Terbaru</span>
        </div>

        <div className="table-scroll">
          <table>
            <thead>
              <tr>
                <th>NAMA GURU</th>
                <th>AKTIVITAS</th>
                <th>MATA PELAJARAN</th>
                <th>WAKTU</th>
              </tr>
            </thead>

            <tbody>
              {activities.map((item, index) => (
                <tr key={index}>
                  <td><strong>{item[0]}</strong></td>
                  <td>{item[1]}</td>
                  <td>{item[2]}</td>
                  <td>{item[3]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

      </div>

    </section>
  );
}

/* =====================================================
   REKAP AKTIVITAS
===================================================== */

function RekapAktivitas() {
  const data = [
    { name: "Senin", value: 90 },
    { name: "Selasa", value: 130 },
    { name: "Rabu", value: 170 },
    { name: "Kamis", value: 115 },
    { name: "Jumat", value: 150 },
    { name: "Sabtu", value: 185 },
    { name: "Minggu", value: 140 },
  ];

  return (
    <section className="content">

      <PageTitle
        title="Rekap Aktivitas"
        subtitle="Lihat ringkasan aktivitas pengguna E-Learning."
      />

      <div className="stats-grid">
        <StatCard icon="▤" title="Total Materi" value="1,284" />
        <StatCard icon="✎" title="Total Quiz" value="456" />
        <StatCard icon="▣" title="Total Ujian" value="82" />
        <StatCard icon="♙" title="Guru Aktif" value="124" />
      </div>

      <div className="panel">

        <div className="panel-header">
          <div>
            <h3>Tren Aktivitas Mingguan</h3>
            <p>Jumlah aktivitas selama satu minggu.</p>
          </div>
        </div>

        <div className="weekly-chart">
          {data.map((item) => (
            <div
              key={item.name}
              title={`${item.name}: ${item.value} aktivitas`}
              style={{ height: `${item.value}px` }}
            />
          ))}
        </div>

        <div className="week-labels">
          {data.map((item) => (
            <span key={item.name}>{item.name.slice(0, 3)}</span>
          ))}
        </div>

      </div>

      <div className="panel report-panel">
        <h3>Ringkasan Aktivitas</h3>

        <div className="report-row">
          <span>Materi diunggah</span>
          <strong>1.284</strong>
        </div>

        <div className="report-row">
          <span>Quiz dibuat</span>
          <strong>456</strong>
        </div>

        <div className="report-row">
          <span>Ujian dibuat</span>
          <strong>82</strong>
        </div>

        <div className="report-row">
          <span>Penilaian belum selesai</span>
          <strong>12</strong>
        </div>
      </div>

    </section>
  );
}

/* =====================================================
   KOMPONEN DATA MANAGER
   CRUD LOKAL
===================================================== */

function DataManager({
  title,
  subtitle,
  addLabel,
  columns,
  initialData,
  search,
}: {
  title: string;
  subtitle: string;
  addLabel: string;
  columns: string[];
  initialData: RowData[];
  search: string;
}) {
  const [data, setData] = useState<RowData[]>(initialData);
  const [selectedId, setSelectedId] = useState<number | null>(null);
  const [showModal, setShowModal] = useState(false);
  const [modalType, setModalType] = useState<"tambah" | "edit">("tambah");
  const [form, setForm] = useState<Record<string, string>>({});

  const filteredData = data.filter((item) =>
    columns.some((column) =>
      String(item[column] ?? "")
        .toLowerCase()
        .includes(search.toLowerCase())
    )
  );

  const openTambah = () => {
    setForm(Object.fromEntries(columns.map((col) => [col, ""])));
    setModalType("tambah");
    setShowModal(true);
  };

  const openEdit = () => {
    const selected = data.find((item) => item.id === selectedId);

    if (!selected) {
      alert("Pilih data yang ingin diedit terlebih dahulu.");
      return;
    }

    setForm(
      Object.fromEntries(
        columns.map((col) => [col, String(selected[col] ?? "")])
      )
    );

    setModalType("edit");
    setShowModal(true);
  };

  const handleDelete = () => {
    const selected = data.find((item) => item.id === selectedId);

    if (!selected) {
      alert("Pilih data yang ingin dihapus terlebih dahulu.");
      return;
    }

    if (!window.confirm("Yakin ingin menghapus data ini?")) return;

    setData((prev) => prev.filter((item) => item.id !== selectedId));
    setSelectedId(null);
  };

  const handleSave = () => {
    if (columns.some((col) => !form[col]?.trim())) {
      alert("Semua kolom wajib diisi.");
      return;
    }

    if (modalType === "tambah") {
      setData((prev) => [
        ...prev,
        {
          id: Date.now(),
          ...form,
        },
      ]);
    } else {
      setData((prev) =>
        prev.map((item) =>
          item.id === selectedId
            ? { ...item, ...form }
            : item
        )
      );
    }

    setShowModal(false);
    setSelectedId(null);
  };

  return (
    <>
      <div className="table-card">

        <div className="manager-header">
          <div>
            <h3>{title}</h3>
            <p>{subtitle}</p>
          </div>

          <span className="data-count">{filteredData.length} Data</span>
        </div>

        <div className="manager-actions">
          <button className="primary-button" onClick={openTambah}>
            ＋ {addLabel}
          </button>

          <button className="edit-button" onClick={openEdit}>
            ✎ Edit
          </button>

          <button className="delete-button" onClick={handleDelete}>
            × Hapus
          </button>
        </div>

        <div className="table-scroll">
          <table>
            <thead>
              <tr>
                {columns.map((col) => (
                  <th key={col}>{col.toUpperCase()}</th>
                ))}
                <th>AKSI</th>
              </tr>
            </thead>

            <tbody>
              {filteredData.length === 0 ? (
                <tr>
                  <td colSpan={columns.length + 1}>
                    Tidak ada data ditemukan.
                  </td>
                </tr>
              ) : (
                filteredData.map((item) => (
                  <tr
                    key={item.id}
                    className={selectedId === item.id ? "row-selected" : ""}
                    onClick={() => setSelectedId(item.id)}
                  >
                    {columns.map((col) => (
                      <td key={col}>
                        {col === "Status" ? (
                          <span
                            className={`status ${
                              item[col] === "Aktif"
                                ? "active"
                                : "leave"
                            }`}
                          >
                            {String(item[col])}
                          </span>
                        ) : (
                          item[col]
                        )}
                      </td>
                    ))}

                    <td>
                      <button
                        className="select-row-button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelectedId(item.id);
                        }}
                      >
                        {selectedId === item.id ? "Dipilih" : "Pilih"}
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        <div className="manager-footer">
          Klik salah satu baris untuk memilih data.
        </div>

      </div>

      {showModal && (
        <div
          className="admin-modal-overlay"
          onClick={() => setShowModal(false)}
        >
          <div
            className="admin-modal"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="admin-modal-header">
              <div>
                <h2>
                  {modalType === "tambah" ? addLabel : "Edit Data"}
                </h2>
                <p>Lengkapi informasi berikut.</p>
              </div>

              <button
                className="modal-close"
                onClick={() => setShowModal(false)}
              >
                ×
              </button>
            </div>

            <div className="admin-modal-body">
              {columns.map((col) => (
                <div className="form-group" key={col}>
                  <label>{col}</label>

                  <input
                    type="text"
                    value={form[col] ?? ""}
                    onChange={(e) =>
                      setForm((prev) => ({
                        ...prev,
                        [col]: e.target.value,
                      }))
                    }
                    placeholder={`Masukkan ${col.toLowerCase()}`}
                  />
                </div>
              ))}
            </div>

            <div className="admin-modal-footer">
              <button
                className="modal-cancel"
                onClick={() => setShowModal(false)}
              >
                Batal
              </button>

              <button className="modal-save" onClick={handleSave}>
                {modalType === "tambah" ? "＋ Tambah Data" : "✓ Simpan"}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

/* =====================================================
   STAT CARD
===================================================== */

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

/* =====================================================
   PAGE TITLE
===================================================== */

function PageTitle({
  title,
  subtitle,
}: {
  title: string;
  subtitle: string;
}) {
  return (
    <div className="page-heading">
      <div>
        <h1>{title}</h1>
        <p>{subtitle}</p>
      </div>
    </div>
  );
}
