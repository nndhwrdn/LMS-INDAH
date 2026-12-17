
"use client";

import { useEffect, useState } from "react";
import type { Dispatch, SetStateAction } from "react";
import "./admin.css";

/* =====================================================
   TYPE DATA
===================================================== */

type Menu =
  | "dashboard"
  | "kelas"
  | "siswa"
  | "guru"
  | "mapel"
  | "laporan"
  | "aktivitas";

type RowData = {
  id: string;
  [key: string]: string;
};

type DataState = {
  kelas: RowData[];
  siswa: RowData[];
  guru: RowData[];
  mapel: RowData[];
  aktivitas: RowData[];
};

const menuItems: { id: Menu; label: string; icon: string }[] = [
  { id: "dashboard", label: "Dashboard", icon: "▦" },
  { id: "kelas", label: "Data Kelas", icon: "▤" },
  { id: "siswa", label: "Data Siswa", icon: "♙" },
  { id: "guru", label: "Data Guru", icon: "♧" },
  { id: "mapel", label: "Data Mata Pelajaran", icon: "▣" },
  { id: "laporan", label: "Generate Laporan", icon: "▥" },
  { id: "aktivitas", label: "Monitoring Aktivitas", icon: "◷" },
];

/* =====================================================
   DATA AWAL
===================================================== */

const initialKelas: RowData[] = [
  {
    id: "kelas-1",
    "Nama Kelas": "X PPLG 1",
    "Wali Kelas": "Suci Indah Sari",
    "Jumlah Siswa": "32",
  },
  {
    id: "kelas-2",
    "Nama Kelas": "XI PPLG 1",
    "Wali Kelas": "Budi Pratama",
    "Jumlah Siswa": "30",
  },
  {
    id: "kelas-3",
    "Nama Kelas": "XII PPLG 1",
    "Wali Kelas": "Ahmad Hidayat",
    "Jumlah Siswa": "34",
  },
];

const initialSiswa: RowData[] = [
  {
    id: "siswa-1",
    NISN: "0012345678",
    "Nama Siswa": "Ahmad Al-Ghifari",
    Kelas: "XII PPLG 1",
  },
  {
    id: "siswa-2",
    NISN: "0087654321",
    "Nama Siswa": "Bella Safira",
    Kelas: "XI PPLG 1",
  },
  {
    id: "siswa-3",
    NISN: "0054321678",
    "Nama Siswa": "Citra Putri",
    Kelas: "X PPLG 1",
  },
];

const initialGuru: RowData[] = [
  {
    id: "guru-1",
    "Nama Guru": "Suci Indah Sari",
    Email: "suci@citranegara.sch.id",
    "Mata Pelajaran": "Matematika",
  },
  {
    id: "guru-2",
    "Nama Guru": "Budi Pratama",
    Email: "budi@citranegara.sch.id",
    "Mata Pelajaran": "Pemrograman Web",
  },
  {
    id: "guru-3",
    "Nama Guru": "Ahmad Hidayat",
    Email: "ahmad@citranegara.sch.id",
    "Mata Pelajaran": "Bahasa Indonesia",
  },
];

const initialMapel: RowData[] = [
  {
    id: "mapel-1",
    "Nama Mata Pelajaran": "Matematika",
    "Kode Mapel": "MTK001",
    "Guru Pengampu": "Suci Indah Sari",
  },
  {
    id: "mapel-2",
    "Nama Mata Pelajaran": "Bahasa Indonesia",
    "Kode Mapel": "BIN001",
    "Guru Pengampu": "Ahmad Hidayat",
  },
  {
    id: "mapel-3",
    "Nama Mata Pelajaran": "Pemrograman Web",
    "Kode Mapel": "PPLG001",
    "Guru Pengampu": "Budi Pratama",
  },
];

/* =====================================================
   DATA AKTIVITAS GURU DAN MURID
===================================================== */

const initialAktivitas: RowData[] = [
  {
    id: "aktivitas-1",
    "Nama Pengguna": "Suci Indah Sari",
    Role: "Guru",
    Aktivitas: "Menambahkan Materi",
    "Mata Pelajaran": "Matematika",
    Waktu: "10 Menit Lalu",
  },
  {
    id: "aktivitas-2",
    "Nama Pengguna": "Budi Pratama",
    Role: "Guru",
    Aktivitas: "Membuat Kuis",
    "Mata Pelajaran": "Pemrograman Web",
    Waktu: "30 Menit Lalu",
  },
  {
    id: "aktivitas-3",
    "Nama Pengguna": "Ahmad Hidayat",
    Role: "Guru",
    Aktivitas: "Membuat Tugas",
    "Mata Pelajaran": "Bahasa Indonesia",
    Waktu: "45 Menit Lalu",
  },
  {
    id: "aktivitas-4",
    "Nama Pengguna": "Ahmad Al-Ghifari",
    Role: "Murid",
    Aktivitas: "Melihat Materi",
    "Mata Pelajaran": "Matematika",
    Waktu: "1 Jam Lalu",
  },
  {
    id: "aktivitas-5",
    "Nama Pengguna": "Bella Safira",
    Role: "Murid",
    Aktivitas: "Mengerjakan Kuis",
    "Mata Pelajaran": "Bahasa Indonesia",
    Waktu: "2 Jam Lalu",
  },
  {
    id: "aktivitas-6",
    "Nama Pengguna": "Citra Putri",
    Role: "Murid",
    Aktivitas: "Mengumpulkan Tugas",
    "Mata Pelajaran": "Pemrograman Web",
    Waktu: "3 Jam Lalu",
  },
];

/* =====================================================
   MENYESUAIKAN DATA AKTIVITAS LAMA
===================================================== */

function normalizeAktivitas(data: RowData[]): RowData[] {
  return data.map((item) => ({
    ...item,
    "Nama Pengguna":
      item["Nama Pengguna"] || item["Nama Guru"] || "",
    Role: item.Role || "Guru",
    Aktivitas: item.Aktivitas || "",
    "Mata Pelajaran": item["Mata Pelajaran"] || "",
    Waktu: item.Waktu || "",
  }));
}

/* =====================================================
   MEMBERSIHKAN DATA GURU LAMA
===================================================== */

function normalizeGuru(data: RowData[]): RowData[] {
  return data.map((item) => {
    const { Status, ...guruTanpaStatus } = item;
    return guruTanpaStatus;
  });
}

/* =====================================================
   LOCAL STORAGE
===================================================== */

function usePersistentData(
  key: string,
  initialData: RowData[]
): [RowData[], Dispatch<SetStateAction<RowData[]>>] {
  const [data, setData] = useState<RowData[]>(initialData);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    try {
      const savedData = localStorage.getItem(key);

      if (savedData !== null) {
        const parsedData = JSON.parse(savedData);

        if (Array.isArray(parsedData)) {
          if (key === "lms_admin_aktivitas") {
            const normalized = normalizeAktivitas(parsedData);

            const sudahAdaMurid = normalized.some(
              (item) => item.Role === "Murid"
            );

            const dataAktivitas = sudahAdaMurid
              ? normalized
              : [
                  ...normalized,
                  ...initialAktivitas.filter(
                    (item) => item.Role === "Murid"
                  ),
                ];

            setData(dataAktivitas);

            localStorage.setItem(
              key,
              JSON.stringify(dataAktivitas)
            );
          } else if (key === "lms_admin_guru") {
            const cleanedGuru = normalizeGuru(parsedData);

            setData(cleanedGuru);

            localStorage.setItem(
              key,
              JSON.stringify(cleanedGuru)
            );
          } else {
            setData(parsedData);
          }
        }
      }
    } catch (error) {
      console.error("Gagal membaca data:", error);
    }

    setLoaded(true);
  }, [key]);

  useEffect(() => {
    if (!loaded) return;

    try {
      localStorage.setItem(key, JSON.stringify(data));
    } catch (error) {
      console.error("Gagal menyimpan data:", error);
      alert("Data gagal disimpan. Periksa kapasitas penyimpanan browser.");
    }
  }, [data, key, loaded]);

  return [data, setData];
}

/* =====================================================
   ADMIN PAGE
===================================================== */

export default function AdminPage() {
  const [activeMenu, setActiveMenu] = useState<Menu>("dashboard");
  const [search, setSearch] = useState("");

  const [kelas, setKelas] = usePersistentData(
    "lms_admin_kelas",
    initialKelas
  );

  const [siswa, setSiswa] = usePersistentData(
    "lms_admin_siswa",
    initialSiswa
  );

  const [guru, setGuru] = usePersistentData(
    "lms_admin_guru",
    initialGuru
  );

  const [mapel, setMapel] = usePersistentData(
    "lms_admin_mapel",
    initialMapel
  );

  const [aktivitas, setAktivitas] = usePersistentData(
    "lms_admin_aktivitas",
    initialAktivitas
  );

  const changeMenu = (menu: Menu) => {
    setActiveMenu(menu);
    setSearch("");
  };

  return (
    <div className="admin-layout">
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
          onClick={() => (window.location.href = "/login")}
        >
          <span className="sidebar-icon">⇥</span>
          Logout
        </button>
      </aside>

      <main className="admin-main">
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
              <div className="profile-avatar">GH</div>
              <div>
                <strong>Gofar Hilman</strong>
                <small>Administrator</small>
              </div>
            </div>
          </div>
        </header>

        {activeMenu === "dashboard" && (
          <Dashboard
            kelas={kelas}
            siswa={siswa}
            guru={guru}
            mapel={mapel}
            aktivitas={aktivitas}
          />
        )}

        {activeMenu === "kelas" && (
          <DataManager
            title="Data Kelas"
            subtitle="Kelola seluruh data kelas sekolah."
            addLabel="Tambah Kelas"
            columns={["Nama Kelas", "Wali Kelas", "Jumlah Siswa"]}
            data={kelas}
            setData={setKelas}
            search={search}
          />
        )}

        {activeMenu === "siswa" && (
          <DataManager
            title="Data Siswa"
            subtitle="Kelola informasi seluruh siswa."
            addLabel="Tambah Siswa"
            columns={["NISN", "Nama Siswa", "Kelas"]}
            data={siswa}
            setData={setSiswa}
            search={search}
          />
        )}

        {activeMenu === "guru" && (
          <DataManager
            title="Data Guru"
            subtitle="Kelola informasi seluruh guru."
            addLabel="Tambah Guru"
            columns={[
              "Nama Guru",
              "Email",
              "Mata Pelajaran",
            ]}
            data={guru}
            setData={setGuru}
            search={search}
          />
        )}

        {activeMenu === "mapel" && (
          <DataManager
            title="Data Mata Pelajaran"
            subtitle="Kelola mata pelajaran yang tersedia di sekolah."
            addLabel="Tambah Mapel"
            columns={[
              "Nama Mata Pelajaran",
              "Kode Mapel",
              "Guru Pengampu",
            ]}
            data={mapel}
            setData={setMapel}
            search={search}
          />
        )}

        {activeMenu === "aktivitas" && (
          <RiwayatAktivitas
            data={aktivitas}
            setData={setAktivitas}
            search={search}
          />
        )}

        {activeMenu === "laporan" && (
          <GenerateLaporan
            kelas={kelas}
            siswa={siswa}
            guru={guru}
            mapel={mapel}
            aktivitas={aktivitas}
          />
        )}
      </main>
    </div>
  );
}

/* =====================================================
   DASHBOARD
===================================================== */

function Dashboard({
  kelas,
  siswa,
  guru,
  mapel,
  aktivitas,
}: {
  kelas: RowData[];
  siswa: RowData[];
  guru: RowData[];
  mapel: RowData[];
  aktivitas: RowData[];
}) {
  return (
    <section className="content">
      <PageTitle
        title="SELAMAT DATANG, ADMIN!"
        subtitle="Kelola dan pantau aktivitas E-Learning Citra Negara."
      />

      <div className="stats-grid">
        <StatCard icon="♙" title="Total Guru" value={String(guru.length)} />
        <StatCard icon="♧" title="Total Siswa" value={String(siswa.length)} />
        <StatCard icon="▤" title="Total Kelas" value={String(kelas.length)} />
        <StatCard icon="▥" title="Total Mapel" value={String(mapel.length)} />
      </div>

      <div className="panel dashboard-data-panel">
        <div className="panel-header">
          <div>
            <h3>Aktivitas Terbaru</h3>
            <p>Riwayat aktivitas Guru dan Murid E-Learning.</p>
          </div>

          <span className="live">● Terbaru</span>
        </div>

        <div className="dashboard-data-list">
          {aktivitas.length === 0 ? (
            <p>Belum ada aktivitas.</p>
          ) : (
            aktivitas.slice(-5).reverse().map((item) => (
              <div className="activity-item" key={item.id}>
                <div className="activity-icon">◷</div>

                <div className="activity-text">
                  <div>
                    <strong>
                      {item["Nama Pengguna"] || item["Nama Guru"]}
                    </strong>{" "}
                    <span>
                      ({item.Role || "Guru"}) - {item.Aktivitas}
                      {" - "}
                      {item["Mata Pelajaran"]}
                    </span>
                  </div>

                  <small>{item.Waktu}</small>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </section>
  );
}

/* =====================================================
   KOMPONEN CRUD DATA
===================================================== */

function DataManager({
  title,
  subtitle,
  addLabel,
  columns,
  data,
  setData,
  search,
}: {
  title: string;
  subtitle: string;
  addLabel: string;
  columns: string[];
  data: RowData[];
  setData: Dispatch<SetStateAction<RowData[]>>;
  search: string;
}) {
  const [selectedId, setSelectedId] = useState<string | null>(null);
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

  const selectedExists = filteredData.some(
    (item) => item.id === selectedId
  );

  const openTambah = () => {
    setForm(Object.fromEntries(columns.map((col) => [col, ""])));
    setModalType("tambah");
    setShowModal(true);
  };

  const openEdit = () => {
    const selected = data.find((row) => row.id === selectedId);

    if (!selected || !selectedExists) {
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
    if (!selectedId || !selectedExists) {
      alert("Pilih data yang ingin dihapus terlebih dahulu.");
      return;
    }

    const selected = data.find((item) => item.id === selectedId);

    if (!selected) return;

    const confirmDelete = window.confirm(
      `Yakin ingin menghapus data "${selected[columns[0]]}"? Data yang dihapus tidak dapat dikembalikan.`
    );

    if (!confirmDelete) return;

    setData((prev) => prev.filter((item) => item.id !== selectedId));
    setSelectedId(null);
  };

  const handleSave = () => {
    if (columns.some((col) => !form[col]?.trim())) {
      alert("Semua kolom wajib diisi.");
      return;
    }

    if (modalType === "tambah") {
      const newData: RowData = {
        id: `${Date.now()}-${Math.random()}`,
        ...form,
      };

      setData((prev) => [...prev, newData]);
    } else {
      if (!selectedId) return;

      setData((prev) =>
        prev.map((item) =>
          item.id === selectedId ? { ...item, ...form } : item
        )
      );
    }

    setShowModal(false);
    setSelectedId(null);
    setForm({});
  };

  return (
    <section className="content">
      <PageTitle title={title} subtitle={subtitle} />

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

          <button
            className="edit-button"
            onClick={openEdit}
            disabled={!selectedExists}
          >
            ✎ Edit
          </button>

          <button
            className="delete-button"
            onClick={handleDelete}
            disabled={!selectedExists}
          >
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
              </tr>
            </thead>

            <tbody>
              {filteredData.length === 0 ? (
                <tr>
                  <td colSpan={columns.length}>
                    Tidak ada data ditemukan.
                  </td>
                </tr>
              ) : (
                filteredData.map((item) => (
                  <tr
                    key={item.id}
                    className={
                      selectedId === item.id ? "row-selected" : ""
                    }
                    onClick={() => setSelectedId(item.id)}
                  >
                    {columns.map((col) => (
                      <td key={col}>
                        {col === "Status" ? (
                          <span
                            className={`status ${
                              item[col] === "Aktif" ? "active" : "leave"
                            }`}
                          >
                            {item[col]}
                          </span>
                        ) : (
                          item[col]
                        )}
                      </td>
                    ))}
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        <div className="manager-footer">
          {selectedExists
            ? "Data berhasil dipilih. Gunakan tombol Edit atau Hapus di atas."
            : "Klik salah satu baris untuk memilih data."}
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
    </section>
  );
}

/* =====================================================
   MONITORING AKTIVITAS - GURU DAN MURID
   MONITORING TANPA CRUD
===================================================== */

function RiwayatAktivitas({
  data,
  setData,
  search,
}: {
  data: RowData[];
  setData: Dispatch<SetStateAction<RowData[]>>;
  search: string;
}) {
  const [filterUser, setFilterUser] = useState("Semua Pengguna");
  const [filterAktivitas, setFilterAktivitas] = useState("Semua Aktivitas");
  const [selectedActivity, setSelectedActivity] = useState<RowData | null>(null);

  const normalizedData = normalizeAktivitas(data);

  const daftarAktivitas = Array.from(
    new Set(normalizedData.map((item) => item.Aktivitas).filter(Boolean))
  );

  const filteredData = normalizedData.filter((item) => {
    const cocokSearch = [
      item["Nama Pengguna"],
      item.Role,
      item.Aktivitas,
      item["Mata Pelajaran"],
      item.Waktu,
    ].some((value) =>
      String(value ?? "").toLowerCase().includes(search.toLowerCase())
    );

    const cocokUser =
      filterUser === "Semua Pengguna" ||
      item.Role === filterUser;

    const cocokAktivitas =
      filterAktivitas === "Semua Aktivitas" ||
      item.Aktivitas === filterAktivitas;

    return cocokSearch && cocokUser && cocokAktivitas;
  });

  const handleRefresh = () => {
    try {
      const savedData = localStorage.getItem("lms_admin_aktivitas");

      if (savedData !== null) {
        const parsedData = JSON.parse(savedData);

        if (Array.isArray(parsedData)) {
          const normalized = normalizeAktivitas(parsedData);

          setData(normalized);

          localStorage.setItem(
            "lms_admin_aktivitas",
            JSON.stringify(normalized)
          );
        }
      }

      setFilterUser("Semua Pengguna");
      setFilterAktivitas("Semua Aktivitas");
      setSelectedActivity(null);

      alert("Data aktivitas berhasil diperbarui.");
    } catch (error) {
      console.error("Gagal memperbarui aktivitas:", error);
      alert("Gagal memperbarui data aktivitas.");
    }
  };

  const handleDownload = () => {
    if (filteredData.length === 0) {
      alert("Tidak ada aktivitas untuk diunduh.");
      return;
    }

    const columns = [
      "Nama Pengguna",
      "Role",
      "Aktivitas",
      "Mata Pelajaran",
      "Waktu",
    ];

    const escapeCSV = (value: string) =>
      `"${String(value ?? "").replace(/"/g, '""')}"`;

    const header = columns.map(escapeCSV).join(",");

    const rows = filteredData.map((item) =>
      columns.map((col) => escapeCSV(item[col])).join(",")
    );

    const csvContent = [header, ...rows].join("\n");

    const blob = new Blob(["\uFEFF" + csvContent], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "riwayat-aktivitas-lms-citra-negara.csv";

    document.body.appendChild(link);
    link.click();
    link.remove();

    URL.revokeObjectURL(url);
  };

  return (
    <section className="content">
      <PageTitle
        title="Monitoring Aktivitas"
        subtitle="Pantau riwayat aktivitas Guru dan Murid E-Learning."
      />

      <div className="table-card">
        <div className="manager-header">
          <div>
            <h3>Riwayat Aktivitas</h3>
            <p>Daftar aktivitas Guru dan Murid yang tercatat di dalam sistem.</p>
          </div>

          <span className="data-count">
            {filteredData.length} Aktivitas
          </span>
        </div>

        <div className="manager-actions activity-actions">
          <select
            className="activity-filter-select"
            value={filterUser}
            onChange={(e) => setFilterUser(e.target.value)}
          >
            <option value="Semua Pengguna">Semua Pengguna</option>
            <option value="Guru">Guru</option>
            <option value="Murid">Murid</option>
          </select>

          <select
            className="activity-filter-select"
            value={filterAktivitas}
            onChange={(e) => setFilterAktivitas(e.target.value)}
          >
            <option value="Semua Aktivitas">Semua Aktivitas</option>

            {daftarAktivitas.map((aktivitas) => (
              <option key={aktivitas} value={aktivitas}>
                {aktivitas}
              </option>
            ))}
          </select>

          <button className="edit-button" onClick={handleRefresh}>
            ↻ Refresh
          </button>

          <button className="primary-button" onClick={handleDownload}>
            ↓ Download CSV
          </button>
        </div>

        <div className="table-scroll">
          <table>
            <thead>
              <tr>
                <th>NAMA PENGGUNA</th>
                <th>ROLE</th>
                <th>AKTIVITAS</th>
                <th>MATA PELAJARAN</th>
                <th>WAKTU</th>
              </tr>
            </thead>

            <tbody>
              {filteredData.length === 0 ? (
                <tr>
                  <td colSpan={5}>Tidak ada aktivitas ditemukan.</td>
                </tr>
              ) : (
                filteredData.map((item) => (
                  <tr
                    key={item.id}
                    onClick={() => setSelectedActivity(item)}
                    style={{ cursor: "pointer" }}
                  >
                    <td>{item["Nama Pengguna"]}</td>
                    <td>{item.Role}</td>
                    <td>{item.Aktivitas}</td>
                    <td>{item["Mata Pelajaran"]}</td>
                    <td>{item.Waktu}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        <div className="manager-footer">
          Klik salah satu baris untuk melihat detail aktivitas.
        </div>
      </div>

      {selectedActivity && (
        <div
          className="admin-modal-overlay"
          onClick={() => setSelectedActivity(null)}
        >
          <div
            className="admin-modal"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="admin-modal-header">
              <div>
                <h2>Detail Aktivitas</h2>
                <p>Informasi riwayat aktivitas pengguna.</p>
              </div>

              <button
                className="modal-close"
                onClick={() => setSelectedActivity(null)}
              >
                ×
              </button>
            </div>

            <div className="admin-modal-body">
              <div className="form-group">
                <label>Nama Pengguna</label>
                <input
                  value={selectedActivity["Nama Pengguna"] ?? ""}
                  readOnly
                />
              </div>

              <div className="form-group">
                <label>Role Pengguna</label>
                <input
                  value={selectedActivity.Role ?? ""}
                  readOnly
                />
              </div>

              <div className="form-group">
                <label>Jenis Aktivitas</label>
                <input
                  value={selectedActivity.Aktivitas ?? ""}
                  readOnly
                />
              </div>

              <div className="form-group">
                <label>Mata Pelajaran</label>
                <input
                  value={selectedActivity["Mata Pelajaran"] ?? ""}
                  readOnly
                />
              </div>

              <div className="form-group">
                <label>Waktu Aktivitas</label>
                <input
                  value={selectedActivity.Waktu ?? ""}
                  readOnly
                />
              </div>
            </div>

            <div className="admin-modal-footer">
              <button
                className="modal-cancel"
                onClick={() => setSelectedActivity(null)}
              >
                Tutup
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

/* =====================================================
   GENERATE LAPORAN
===================================================== */

function GenerateLaporan({
  kelas,
  siswa,
  guru,
  mapel,
  aktivitas,
}: DataState) {
  const [reportType, setReportType] = useState("siswa");

  const reportOptions: Record<string, { title: string; data: RowData[] }> = {
    kelas: {
      title: "Laporan Data Kelas",
      data: kelas,
    },
    siswa: {
      title: "Laporan Data Siswa",
      data: siswa,
    },
    guru: {
      title: "Laporan Data Guru",
      data: guru,
    },
    mapel: {
      title: "Laporan Mata Pelajaran",
      data: mapel,
    },
    aktivitas: {
      title: "Laporan Aktivitas",
      data: aktivitas,
    },
  };

  const selectedReport = reportOptions[reportType];

  const reportData =
    reportType === "aktivitas"
      ? normalizeAktivitas(selectedReport.data)
      : reportType === "guru"
        ? normalizeGuru(selectedReport.data)
        : selectedReport.data;

  const columns = reportData[0]
    ? Object.keys(reportData[0]).filter(
        (key) =>
          key !== "id" &&
          !(reportType === "siswa" && key === "Status") &&
          !(reportType === "kelas" && key === "Tingkat") &&
          !(reportType === "guru" && key === "Status")
      )
    : getReportColumns(reportType);

  const downloadCSV = () => {
    if (reportData.length === 0) {
      alert("Tidak ada data untuk diunduh.");
      return;
    }

    const escapeCSV = (value: string) =>
      `"${String(value ?? "").replace(/"/g, '""')}"`;

    const header = columns.map(escapeCSV).join(",");

    const rows = reportData.map((item) =>
      columns.map((col) => escapeCSV(item[col] ?? "")).join(",")
    );

    const csvContent = [header, ...rows].join("\n");

    const blob = new Blob(["\uFEFF" + csvContent], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = `${reportType}-lms-citra-negara.csv`;

    document.body.appendChild(link);
    link.click();
    link.remove();

    URL.revokeObjectURL(url);
  };

  const printReport = () => {
    if (reportData.length === 0) {
      alert("Tidak ada data untuk dicetak.");
      return;
    }

    window.print();
  };

  return (
    <section className="content">
      <PageTitle
        title="Generate Laporan"
        subtitle="Buat, unduh, dan cetak laporan data E-Learning sekolah."
      />

      <div className="panel report-panel">
        <h3>Pilih Jenis Laporan</h3>

        <div className="form-group report-select-group">
          <label>Jenis Laporan</label>

          <select
            value={reportType}
            onChange={(e) => setReportType(e.target.value)}
          >
            <option value="kelas">Laporan Data Kelas</option>
            <option value="siswa">Laporan Data Siswa</option>
            <option value="guru">Laporan Data Guru</option>
            <option value="mapel">Laporan Mata Pelajaran</option>
            <option value="aktivitas">Laporan Aktivitas</option>
          </select>
        </div>

        <div className="report-row">
          <span>Jenis laporan</span>
          <strong>{selectedReport.title}</strong>
        </div>

        <div className="report-row">
          <span>Total data</span>
          <strong>{reportData.length} Data</strong>
        </div>

        <div className="manager-actions report-actions">
          <button className="primary-button" onClick={downloadCSV}>
            ↓ Download CSV
          </button>

          <button className="edit-button" onClick={printReport}>
            Cetak Laporan
          </button>
        </div>
      </div>

      <div className="table-card report-table">
        <div className="manager-header">
          <div>
            <h3>{selectedReport.title}</h3>
            <p>Pratinjau data laporan.</p>
          </div>

          <span className="data-count">
            {reportData.length} Data
          </span>
        </div>

        <div className="table-scroll">
          <table>
            <thead>
              <tr>
                {columns.map((col) => (
                  <th key={col}>{col.toUpperCase()}</th>
                ))}
              </tr>
            </thead>

            <tbody>
              {reportData.length === 0 ? (
                <tr>
                  <td colSpan={Math.max(columns.length, 1)}>
                    Belum ada data laporan.
                  </td>
                </tr>
              ) : (
                reportData.map((item) => (
                  <tr key={item.id}>
                    {columns.map((col) => (
                      <td key={col}>{item[col] ?? ""}</td>
                    ))}
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}

/* =====================================================
   REPORT COLUMNS
===================================================== */

function getReportColumns(type: string): string[] {
  const columns: Record<string, string[]> = {
    kelas: ["Nama Kelas", "Wali Kelas", "Jumlah Siswa"],
    siswa: ["NISN", "Nama Siswa", "Kelas"],
    guru: ["Nama Guru", "Email", "Mata Pelajaran"],
    mapel: ["Nama Mata Pelajaran", "Kode Mapel", "Guru Pengampu"],
    aktivitas: [
      "Nama Pengguna",
      "Role",
      "Aktivitas",
      "Mata Pelajaran",
      "Waktu",
    ],
  };

  return columns[type] ?? [];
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
