
"use client";

import { useEffect, useMemo, useState } from "react";
import "../admin/admin.css";
import "./kurikulum.css";

type Menu = "Dashboard" | "Jadwal Guru" | "Rekap Aktivitas";

type AdminRow = {
  id?: string | number;
  [key: string]: any;
};

type Schedule = {
  id: string;
  teacher: string;
  subject: string;
  className: string;
  day: string;
  startTime: string;
  endTime: string;
};

type Activity = {
  id?: string | number;
  name: string;
  role: string;
  activity: string;
  subject: string;
  time: string;
};

const DAYS = ["Senin", "Selasa", "Rabu", "Kamis", "Jumat", "Sabtu"];

const STORAGE = {
  guru: "lms_admin_guru",
  mapel: "lms_admin_mapel",
  kelas: "lms_admin_kelas",
  aktivitas: "lms_admin_aktivitas",
  jadwal: "lms_kurikulum_jadwal",
};

const emptyForm = {
  teacher: "",
  subject: "",
  className: "",
  day: "Senin",
  startTime: "07:00",
  endTime: "08:00",
};

function readStorage<T>(key: string, fallback: T): T {
  try {
    const value = localStorage.getItem(key);
    if (!value) return fallback;

    const parsed = JSON.parse(value);
    return parsed ?? fallback;
  } catch {
    return fallback;
  }
}

function safeText(value: unknown): string {
  if (value === null || value === undefined) return "";
  return String(value).trim();
}

function getField(row: AdminRow, ...keys: string[]): string {
  for (const key of keys) {
    const value = row?.[key];

    if (
      value !== undefined &&
      value !== null &&
      String(value).trim() !== ""
    ) {
      return String(value).trim();
    }
  }

  return "";
}

function getUnique(values: string[]): string[] {
  return Array.from(
    new Set(values.map((value) => safeText(value)).filter(Boolean))
  );
}

function createId(): string {
  if (
    typeof crypto !== "undefined" &&
    typeof crypto.randomUUID === "function"
  ) {
    return crypto.randomUUID();
  }

  return `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
}

function normalizeSchedule(item: any, index: number): Schedule {
  return {
    id: safeText(item?.id) || `jadwal-lama-${index}-${createId()}`,
    teacher: getField(
      item,
      "teacher",
      "Nama Guru",
      "teacherName",
      "namaGuru",
      "guru"
    ),
    subject: getField(
      item,
      "subject",
      "Nama Mata Pelajaran",
      "subjectName",
      "namaMapel",
      "mapel",
      "Mata Pelajaran"
    ),
    className: getField(
      item,
      "className",
      "Nama Kelas",
      "kelas",
      "namaKelas",
      "class"
    ),
    day: getField(item, "day", "hari") || "Senin",
    startTime: getField(item, "startTime", "jamMulai", "mulai"),
    endTime: getField(item, "endTime", "jamSelesai", "selesai"),
  };
}

function downloadCSV(filename: string, rows: string[][]) {
  const csv = rows
    .map((row) =>
      row
        .map((value) => `"${String(value ?? "").replace(/"/g, '""')}"`)
        .join(",")
    )
    .join("\n");

  const blob = new Blob(["\uFEFF" + csv], {
    type: "text/csv;charset=utf-8;",
  });

  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");

  link.href = url;
  link.download = filename;

  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);

  URL.revokeObjectURL(url);
}

export default function KurikulumPage() {
  const [activeMenu, setActiveMenu] = useState<Menu>("Dashboard");

  const [teachers, setTeachers] = useState<AdminRow[]>([]);
  const [subjects, setSubjects] = useState<AdminRow[]>([]);
  const [classes, setClasses] = useState<AdminRow[]>([]);
  const [activities, setActivities] = useState<Activity[]>([]);
  const [schedules, setSchedules] = useState<Schedule[]>([]);

  const [search, setSearch] = useState("");
  const [activitySearch, setActivitySearch] = useState("");
  const [roleFilter, setRoleFilter] = useState("Semua");

  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [selectedActivity, setSelectedActivity] =
    useState<Activity | null>(null);

  const [form, setForm] = useState(emptyForm);

  // MEMBACA DATA ADMIN DAN KURIKULUM
  const loadData = () => {
    const guruData = readStorage<AdminRow[]>(STORAGE.guru, []);
    const mapelData = readStorage<AdminRow[]>(STORAGE.mapel, []);
    const kelasData = readStorage<AdminRow[]>(STORAGE.kelas, []);
    const aktivitasData = readStorage<AdminRow[]>(STORAGE.aktivitas, []);
    const jadwalData = readStorage<any[]>(STORAGE.jadwal, []);

    setTeachers(Array.isArray(guruData) ? guruData : []);
    setSubjects(Array.isArray(mapelData) ? mapelData : []);
    setClasses(Array.isArray(kelasData) ? kelasData : []);

    setActivities(
      (Array.isArray(aktivitasData) ? aktivitasData : []).map(
        (item, index) => ({
          id: item?.id ?? index,
          name:
            getField(
              item,
              "Nama Pengguna",
              "name",
              "user",
              "username",
              "nama"
            ) || "Pengguna",
          role: getField(item, "Role", "role") || "-",
          activity:
            getField(
              item,
              "Aktivitas",
              "activity",
              "description",
              "action"
            ) || "Melakukan aktivitas",
          subject:
            getField(item, "Mata Pelajaran", "subject", "mapel") || "-",
          time:
            getField(item, "Waktu", "time", "date", "createdAt") || "-",
        })
      )
    );

    const normalizedSchedules = (
      Array.isArray(jadwalData) ? jadwalData : []
    ).map((item, index) => normalizeSchedule(item, index));

    setSchedules(normalizedSchedules);
  };

  useEffect(() => {
    loadData();

    const handleStorage = () => loadData();
    const handleFocus = () => loadData();

    window.addEventListener("storage", handleStorage);
    window.addEventListener("focus", handleFocus);

    return () => {
      window.removeEventListener("storage", handleStorage);
      window.removeEventListener("focus", handleFocus);
    };
  }, []);

  // PILIHAN GURU
  const teacherOptions = useMemo(() => {
    return getUnique(
      teachers.map((item) =>
        getField(
          item,
          "Nama Guru",
          "name",
          "nama",
          "teacher",
          "namaGuru",
          "fullName"
        )
      )
    );
  }, [teachers]);

  // PILIHAN MAPEL
  const subjectOptions = useMemo(() => {
    return getUnique(
      subjects.map((item) =>
        getField(
          item,
          "Nama Mata Pelajaran",
          "name",
          "nama",
          "subject",
          "Mata Pelajaran",
          "mapel",
          "namaMapel"
        )
      )
    );
  }, [subjects]);

  // PILIHAN KELAS
  const classOptions = useMemo(() => {
    return getUnique(
      classes.map((item) =>
        getField(
          item,
          "Nama Kelas",
          "name",
          "nama",
          "kelas",
          "className",
          "namaKelas"
        )
      )
    );
  }, [classes]);

  // FILTER JADWAL
  const filteredSchedules = useMemo(() => {
    const keyword = safeText(search).toLowerCase();

    return schedules.filter((item) => {
      const teacher = safeText(item.teacher).toLowerCase();
      const subject = safeText(item.subject).toLowerCase();
      const className = safeText(item.className).toLowerCase();
      const day = safeText(item.day).toLowerCase();

      return (
        teacher.includes(keyword) ||
        subject.includes(keyword) ||
        className.includes(keyword) ||
        day.includes(keyword)
      );
    });
  }, [schedules, search]);

  // FILTER AKTIVITAS
  const filteredActivities = useMemo(() => {
    const keyword = safeText(activitySearch).toLowerCase();
    const selectedRole = safeText(roleFilter).toLowerCase();

    return activities.filter((item) => {
      const name = safeText(item.name).toLowerCase();
      const activity = safeText(item.activity).toLowerCase();
      const role = safeText(item.role).toLowerCase();

      const matchSearch =
        name.includes(keyword) || activity.includes(keyword);

      const matchRole =
        roleFilter === "Semua" || role.includes(selectedRole);

      return matchSearch && matchRole;
    });
  }, [activities, activitySearch, roleFilter]);

  // SIMPAN JADWAL KE LOCAL STORAGE
  const saveSchedules = (data: Schedule[]) => {
    try {
      localStorage.setItem(STORAGE.jadwal, JSON.stringify(data));
      setSchedules(data);
      return true;
    } catch (error) {
      console.error("Gagal menyimpan jadwal:", error);
      alert("Jadwal gagal disimpan. Periksa penyimpanan browser kamu.");
      return false;
    }
  };

  // TAMBAH JADWAL
  const handleAdd = () => {
    setEditingId(null);
    setForm({ ...emptyForm });
    setShowModal(true);
  };

  // EDIT JADWAL
  const handleEdit = (item: Schedule) => {
    setEditingId(String(item.id));

    setForm({
      teacher: safeText(item.teacher),
      subject: safeText(item.subject),
      className: safeText(item.className),
      day: safeText(item.day) || "Senin",
      startTime: safeText(item.startTime),
      endTime: safeText(item.endTime),
    });

    setShowModal(true);
  };

  // TUTUP MODAL
  const closeModal = () => {
    setShowModal(false);
    setEditingId(null);
    setForm({ ...emptyForm });
  };

  // SIMPAN TAMBAH DAN EDIT
  const handleSave = () => {
    const cleanForm = {
      teacher: safeText(form.teacher),
      subject: safeText(form.subject),
      className: safeText(form.className),
      day: safeText(form.day),
      startTime: safeText(form.startTime),
      endTime: safeText(form.endTime),
    };

    if (
      !cleanForm.teacher ||
      !cleanForm.subject ||
      !cleanForm.className ||
      !cleanForm.day ||
      !cleanForm.startTime ||
      !cleanForm.endTime
    ) {
      alert("Mohon lengkapi semua data jadwal.");
      return;
    }

    if (cleanForm.endTime <= cleanForm.startTime) {
      alert("Jam selesai harus lebih besar dari jam mulai.");
      return;
    }

    // CEK JADWAL BENTROK
    const conflict = schedules.some((item) => {
      if (
        editingId !== null &&
        String(item.id) === String(editingId)
      ) {
        return false;
      }

      if (safeText(item.day) !== cleanForm.day) {
        return false;
      }

      const existingStart = safeText(item.startTime);
      const existingEnd = safeText(item.endTime);

      if (!existingStart || !existingEnd) return false;

      const overlap =
        cleanForm.startTime < existingEnd &&
        cleanForm.endTime > existingStart;

      const sameTeacher =
        safeText(item.teacher).toLowerCase() ===
        cleanForm.teacher.toLowerCase();

      const sameClass =
        safeText(item.className).toLowerCase() ===
        cleanForm.className.toLowerCase();

      return overlap && (sameTeacher || sameClass);
    });

    if (conflict) {
      alert("Jadwal bentrok dengan guru atau kelas lain.");
      return;
    }

    let updatedSchedules: Schedule[];

    if (editingId !== null) {
      // UPDATE BERDASARKAN ID
      const exists = schedules.some(
        (item) => String(item.id) === String(editingId)
      );

      if (!exists) {
        alert("Data jadwal yang ingin diedit tidak ditemukan. Silakan muat ulang halaman.");
        return;
      }

      updatedSchedules = schedules.map((item) => {
        if (String(item.id) === String(editingId)) {
          return {
            ...cleanForm,
            id: String(editingId),
          };
        }

        return item;
      });
    } else {
      // TAMBAH DATA BARU
      updatedSchedules = [
        ...schedules,
        {
          ...cleanForm,
          id: createId(),
        },
      ];
    }

    const success = saveSchedules(updatedSchedules);

    if (success) {
      closeModal();
      alert(
        editingId !== null
          ? "Jadwal berhasil diperbarui."
          : "Jadwal berhasil ditambahkan."
      );
    }
  };

  // HAPUS JADWAL
  const handleDelete = (id: string) => {
    const confirmed = window.confirm(
      "Yakin ingin menghapus jadwal ini?"
    );

    if (!confirmed) return;

    const updatedSchedules = schedules.filter(
      (item) => String(item.id) !== String(id)
    );

    if (updatedSchedules.length === schedules.length) {
      alert("Jadwal tidak ditemukan.");
      return;
    }

    const success = saveSchedules(updatedSchedules);

    if (success) {
      alert("Jadwal berhasil dihapus.");
    }
  };

  // EXPORT JADWAL
  const exportSchedules = () => {
    downloadCSV("Rekap-Jadwal-Guru.csv", [
      [
        "Guru",
        "Mata Pelajaran",
        "Kelas",
        "Hari",
        "Jam Mulai",
        "Jam Selesai",
      ],
      ...filteredSchedules.map((item) => [
        item.teacher,
        item.subject,
        item.className,
        item.day,
        item.startTime,
        item.endTime,
      ]),
    ]);
  };

  // EXPORT AKTIVITAS
  const exportActivities = () => {
    downloadCSV("Rekap-Aktivitas-LMS.csv", [
      [
        "Nama Pengguna",
        "Role",
        "Aktivitas",
        "Mata Pelajaran",
        "Waktu",
      ],
      ...filteredActivities.map((item) => [
        item.name,
        item.role,
        item.activity,
        item.subject,
        item.time,
      ]),
    ]);
  };

  const teacherActivityCount = activities.filter((item) =>
    safeText(item.role).toLowerCase().includes("guru")
  ).length;

  const studentActivityCount = activities.filter((item) => {
    const role = safeText(item.role).toLowerCase();
    return role.includes("murid") || role.includes("siswa");
  }).length;

  return (
    <div className="admin-layout kurikulum-page">
      <aside className="admin-sidebar">
        <div className="brand">
          <div className="brand-title">CITRA NEGARA</div>
          <div className="brand-subtitle">E-Learning System</div>
        </div>

        <nav className="sidebar-menu">
          {(
            ["Dashboard", "Jadwal Guru", "Rekap Aktivitas"] as Menu[]
          ).map((menu) => (
            <button
              key={menu}
              type="button"
              className={`sidebar-item ${
                activeMenu === menu ? "active" : ""
              }`}
              onClick={() => setActiveMenu(menu)}
            >
              <span className="admin-menu-icon">
                {menu === "Dashboard"
                  ? "▦"
                  : menu === "Jadwal Guru"
                    ? "▤"
                    : "▥"}
              </span>
              <span>{menu}</span>
            </button>
          ))}
        </nav>

        <button
          type="button"
          className="logout-button"
          onClick={() => (window.location.href = "/login")}
        >
          ↪ Logout
        </button>
      </aside>

      <main className="admin-main">
        <header className="admin-topbar">
          <div className="kurikulum-topbar-title">
            <h3>Kurikulum</h3>
          </div>

          <div className="topbar-right">
            <div className="admin-profile">
              <div className="profile-avatar">K</div>
              <div>
                <strong>Kurikulum</strong>
                <p>Administrator Akademik</p>
              </div>
            </div>
          </div>
        </header>

        <div className="content">
          {/* DASHBOARD */}
          {activeMenu === "Dashboard" && (
            <>
              <div className="page-heading">
                <div>
                  <h2>Dashboard Kurikulum</h2>
                  <p>Ringkasan pengelolaan akademik sekolah.</p>
                </div>
              </div>

              <div className="stats-grid">
                <div className="stat-card">
                  <div className="stat-icon">♙</div>
                  <div>
                    <p>Total Guru</p>
                    <h2>{teachers.length}</h2>
                  </div>
                </div>

                <div className="stat-card">
                  <div className="stat-icon">▤</div>
                  <div>
                    <p>Total Mata Pelajaran</p>
                    <h2>{subjects.length}</h2>
                  </div>
                </div>

                <div className="stat-card">
                  <div className="stat-icon">▣</div>
                  <div>
                    <p>Total Kelas</p>
                    <h2>{classes.length}</h2>
                  </div>
                </div>

                <div className="stat-card">
                  <div className="stat-icon">◷</div>
                  <div>
                    <p>Total Jadwal</p>
                    <h2>{schedules.length}</h2>
                  </div>
                </div>
              </div>

              <div className="panel kurikulum-panel">
                <div className="panel-header">
                  <div>
                    <h3>Jadwal Guru Terbaru</h3>
                    <p>
                      Ringkasan jadwal mengajar yang telah dibuat.
                    </p>
                  </div>

                  <button
                    type="button"
                    className="primary-button"
                    onClick={() => setActiveMenu("Jadwal Guru")}
                  >
                    Kelola Jadwal
                  </button>
                </div>

                <div className="table-scroll">
                  <table>
                    <thead>
                      <tr>
                        <th>Guru</th>
                        <th>Mata Pelajaran</th>
                        <th>Kelas</th>
                        <th>Hari</th>
                        <th>Waktu</th>
                      </tr>
                    </thead>

                    <tbody>
                      {schedules.slice(0, 5).map((item) => (
                        <tr key={item.id}>
                          <td>{item.teacher || "-"}</td>
                          <td>{item.subject || "-"}</td>
                          <td>{item.className || "-"}</td>
                          <td>{item.day || "-"}</td>
                          <td>
                            {item.startTime || "-"} -{" "}
                            {item.endTime || "-"}
                          </td>
                        </tr>
                      ))}

                      {schedules.length === 0 && (
                        <tr>
                          <td colSpan={5}>
                            Belum ada jadwal guru.
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </div>

              <div className="panel kurikulum-panel">
                <div className="panel-header">
                  <div>
                    <h3>Ringkasan Aktivitas</h3>
                    <p>Aktivitas terbaru pengguna LMS.</p>
                  </div>

                  <button
                    type="button"
                    className="primary-button"
                    onClick={() =>
                      setActiveMenu("Rekap Aktivitas")
                    }
                  >
                    Lihat Aktivitas
                  </button>
                </div>

                <div className="dashboard-data-list">
                  {activities.slice(0, 5).map((item, index) => (
                    <div
                      className="activity-item"
                      key={item.id ?? index}
                    >
                      <div className="activity-icon">◉</div>

                      <div className="activity-text">
                        <strong>{item.name || "Pengguna"}</strong>
                        <p>{item.activity || "-"}</p>
                        <small>{item.time || "-"}</small>
                      </div>
                    </div>
                  ))}

                  {activities.length === 0 && (
                    <div className="kurikulum-empty">
                      Belum ada aktivitas yang tercatat.
                    </div>
                  )}
                </div>
              </div>
            </>
          )}

          {/* JADWAL GURU */}
          {activeMenu === "Jadwal Guru" && (
            <>
              <div className="page-heading">
                <div>
                  <h2>Jadwal Guru</h2>
                  <p>
                    Atur penempatan guru pengampu berdasarkan mata
                    pelajaran dan kelas.
                  </p>
                </div>
              </div>

              <div className="table-card kurikulum-table-card">
                <div className="manager-header">
                  <div>
                    <h3>Data Jadwal Guru</h3>
                    <p className="data-count">
                      Total {schedules.length} jadwal
                    </p>
                  </div>

                  <div className="manager-actions">
                    <input
                      type="text"
                      placeholder="Cari guru, mapel, kelas..."
                      value={search}
                      onChange={(e) => setSearch(e.target.value)}
                    />

                    <button
                      type="button"
                      className="primary-button"
                      onClick={exportSchedules}
                    >
                      ↓ Export CSV
                    </button>

                    <button
                      type="button"
                      className="primary-button"
                      onClick={handleAdd}
                    >
                      + Tambah Jadwal
                    </button>
                  </div>
                </div>

                <div className="table-scroll">
                  <table>
                    <thead>
                      <tr>
                        <th>No</th>
                        <th>Guru Pengampu</th>
                        <th>Mata Pelajaran</th>
                        <th>Kelas</th>
                        <th>Hari</th>
                        <th>Waktu</th>
                        <th>Aksi</th>
                      </tr>
                    </thead>

                    <tbody>
                      {filteredSchedules.map((item, index) => (
                        <tr key={item.id}>
                          <td>{index + 1}</td>
                          <td>{item.teacher || "-"}</td>
                          <td>{item.subject || "-"}</td>
                          <td>{item.className || "-"}</td>
                          <td>{item.day || "-"}</td>
                          <td>
                            {item.startTime || "-"} -{" "}
                            {item.endTime || "-"}
                          </td>
                          <td>
                            <div className="kurikulum-action-buttons">
                              <button
                                type="button"
                                className="edit-button"
                                onClick={() => handleEdit(item)}
                              >
                                Edit
                              </button>

                              <button
                                type="button"
                                className="delete-button"
                                onClick={() =>
                                  handleDelete(item.id)
                                }
                              >
                                Hapus
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}

                      {filteredSchedules.length === 0 && (
                        <tr>
                          <td colSpan={7}>
                            Jadwal tidak ditemukan.
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>

                <div className="manager-footer">
                  Menampilkan {filteredSchedules.length} dari{" "}
                  {schedules.length} jadwal
                </div>
              </div>
            </>
          )}

          {/* REKAP AKTIVITAS */}
          {activeMenu === "Rekap Aktivitas" && (
            <>
              <div className="page-heading">
                <div>
                  <h2>Rekap Aktivitas</h2>
                  <p>
                    Pantau aktivitas guru dan murid dalam LMS.
                  </p>
                </div>
              </div>

              <div className="stats-grid kurikulum-activity-stats">
                <div className="stat-card">
                  <div className="stat-icon">◉</div>
                  <div>
                    <p>Total Aktivitas</p>
                    <h2>{activities.length}</h2>
                  </div>
                </div>

                <div className="stat-card">
                  <div className="stat-icon">♙</div>
                  <div>
                    <p>Aktivitas Guru</p>
                    <h2>{teacherActivityCount}</h2>
                  </div>
                </div>

                <div className="stat-card">
                  <div className="stat-icon">♧</div>
                  <div>
                    <p>Aktivitas Murid</p>
                    <h2>{studentActivityCount}</h2>
                  </div>
                </div>
              </div>

              <div className="table-card kurikulum-table-card">
                <div className="manager-header">
                  <div>
                    <h3>Data Aktivitas Pengguna</h3>
                    <p className="data-count">
                      Total {filteredActivities.length} aktivitas
                    </p>
                  </div>

                  <div className="manager-actions">
                    <input
                      type="text"
                      placeholder="Cari nama atau aktivitas..."
                      value={activitySearch}
                      onChange={(e) =>
                        setActivitySearch(e.target.value)
                      }
                    />

                    <select
                      value={roleFilter}
                      onChange={(e) =>
                        setRoleFilter(e.target.value)
                      }
                    >
                      <option value="Semua">Semua Role</option>
                      <option value="Guru">Guru</option>
                      <option value="Murid">Murid</option>
                    </select>

                    <button
                      type="button"
                      className="primary-button"
                      onClick={exportActivities}
                    >
                      ↓ Download Rekap
                    </button>
                  </div>
                </div>

                <div className="table-scroll">
                  <table>
                    <thead>
                      <tr>
                        <th>No</th>
                        <th>Nama Pengguna</th>
                        <th>Role</th>
                        <th>Aktivitas</th>
                        <th>Mata Pelajaran</th>
                        <th>Waktu</th>
                        <th>Detail</th>
                      </tr>
                    </thead>

                    <tbody>
                      {filteredActivities.map((item, index) => (
                        <tr key={item.id ?? index}>
                          <td>{index + 1}</td>
                          <td>{item.name}</td>
                          <td>{item.role}</td>
                          <td>{item.activity}</td>
                          <td>{item.subject}</td>
                          <td>{item.time}</td>
                          <td>
                            <button
                              type="button"
                              className="edit-button"
                              onClick={() =>
                                setSelectedActivity(item)
                              }
                            >
                              Detail
                            </button>
                          </td>
                        </tr>
                      ))}

                      {filteredActivities.length === 0 && (
                        <tr>
                          <td colSpan={7}>
                            Belum ada aktivitas yang ditemukan.
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>

                <div className="manager-footer">
                  Menampilkan {filteredActivities.length} aktivitas
                </div>
              </div>
            </>
          )}
        </div>
      </main>

      {/* MODAL TAMBAH / EDIT JADWAL */}
      {showModal && (
        <div
          className="admin-modal-overlay"
          onClick={closeModal}
        >
          <div
            className="admin-modal"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="admin-modal-header">
              <h3>
                {editingId !== null
                  ? "Edit Jadwal Guru"
                  : "Tambah Jadwal Guru"}
              </h3>

              <button
                type="button"
                className="modal-close"
                onClick={closeModal}
              >
                ×
              </button>
            </div>

            <div className="admin-modal-body">
              <div className="form-group">
                <label>Guru Pengampu</label>

                <select
                  value={form.teacher}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      teacher: e.target.value,
                    })
                  }
                >
                  <option value="">Pilih Guru</option>

                  {getUnique([
                    ...teacherOptions,
                    form.teacher,
                  ])
                    .filter(Boolean)
                    .map((name) => (
                      <option key={name} value={name}>
                        {name}
                      </option>
                    ))}
                </select>

                {teacherOptions.length === 0 && (
                  <small className="kurikulum-help">
                    Belum ada data guru. Tambahkan guru melalui menu
                    Admin.
                  </small>
                )}
              </div>

              <div className="form-group">
                <label>Mata Pelajaran</label>

                <select
                  value={form.subject}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      subject: e.target.value,
                    })
                  }
                >
                  <option value="">Pilih Mata Pelajaran</option>

                  {getUnique([
                    ...subjectOptions,
                    form.subject,
                  ])
                    .filter(Boolean)
                    .map((name) => (
                      <option key={name} value={name}>
                        {name}
                      </option>
                    ))}
                </select>

                {subjectOptions.length === 0 && (
                  <small className="kurikulum-help">
                    Belum ada data mata pelajaran. Tambahkan mapel
                    melalui menu Admin.
                  </small>
                )}
              </div>

              <div className="form-group">
                <label>Kelas</label>

                <select
                  value={form.className}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      className: e.target.value,
                    })
                  }
                >
                  <option value="">Pilih Kelas</option>

                  {getUnique([
                    ...classOptions,
                    form.className,
                  ])
                    .filter(Boolean)
                    .map((name) => (
                      <option key={name} value={name}>
                        {name}
                      </option>
                    ))}
                </select>

                {classOptions.length === 0 && (
                  <small className="kurikulum-help">
                    Belum ada data kelas. Tambahkan kelas melalui
                    menu Admin.
                  </small>
                )}
              </div>

              <div className="form-group">
                <label>Hari</label>

                <select
                  value={form.day}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      day: e.target.value,
                    })
                  }
                >
                  {DAYS.map((day) => (
                    <option key={day} value={day}>
                      {day}
                    </option>
                  ))}
                </select>
              </div>

              <div className="kurikulum-time-grid">
                <div className="form-group">
                  <label>Jam Mulai</label>

                  <input
                    type="time"
                    value={form.startTime}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        startTime: e.target.value,
                      })
                    }
                  />
                </div>

                <div className="form-group">
                  <label>Jam Selesai</label>

                  <input
                    type="time"
                    value={form.endTime}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        endTime: e.target.value,
                      })
                    }
                  />
                </div>
              </div>
            </div>

            <div className="admin-modal-footer">
              <button
                type="button"
                className="modal-cancel"
                onClick={closeModal}
              >
                Batal
              </button>

              <button
                type="button"
                className="modal-save"
                onClick={handleSave}
              >
                {editingId !== null
                  ? "Simpan Perubahan"
                  : "Simpan"}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* MODAL DETAIL AKTIVITAS */}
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
              <h3>Detail Aktivitas</h3>

              <button
                type="button"
                className="modal-close"
                onClick={() => setSelectedActivity(null)}
              >
                ×
              </button>
            </div>

            <div className="admin-modal-body">
              <div className="form-group">
                <label>Nama Pengguna</label>
                <p>{selectedActivity.name}</p>
              </div>

              <div className="form-group">
                <label>Role</label>
                <p>{selectedActivity.role}</p>
              </div>

              <div className="form-group">
                <label>Aktivitas</label>
                <p>{selectedActivity.activity}</p>
              </div>

              <div className="form-group">
                <label>Mata Pelajaran</label>
                <p>{selectedActivity.subject}</p>
              </div>

              <div className="form-group">
                <label>Waktu</label>
                <p>{selectedActivity.time}</p>
              </div>
            </div>

            <div className="admin-modal-footer">
              <button
                type="button"
                className="modal-cancel"
                onClick={() => setSelectedActivity(null)}
              >
                Tutup
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
