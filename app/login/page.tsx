
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import "./login.css";

export default function LoginPage() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("MURID");
  const [remember, setRemember] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();

    setLoading(true);
    setError("");

    try {
      const response = await fetch("/api/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email,
          password,
          role,
          remember,
        }),
      });

      const text = await response.text();

      let data;

      try {
        data = JSON.parse(text);
      } catch {
        console.error("Respons API bukan JSON:", text);

        throw new Error(
          "Server login mengalami error. Cek terminal VS Code."
        );
      }

      if (!response.ok) {
        throw new Error(
          data.message || "Email atau password salah."
        );
      }

      // REDIRECT BERDASARKAN ROLE DATABASE
      switch (data.user.role) {
        case "ADMIN":
          router.push("/admin");
          break;

        case "GURU":
          router.push("/guru");
          break;

        case "MURID":
          router.push("/siswa");
          break;

        case "KEPSEK":
          router.push("/kepsek");
          break;

        case "WAKAKURI":
          router.push("/kurikulum");
          break;

        default:
          router.push("/");
      }
    } catch (err: any) {
      setError(
        err.message || "Terjadi kesalahan saat login."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="login-page">
      {/* BAGIAN KIRI */}
      <section className="login-left">
        <div className="brand-area">
          <div className="logo-wrapper">
            <div className="logo-glow"></div>

            <img
              src="/logo-citra-negara.png"
              alt="Logo SMK Citra Negara"
              className="school-logo"
            />
          </div>

          <div className="welcome-divider"></div>

          <div className="welcome-content">
            <h1>
              Selamat
              <br />
              Datang
              <br />
              Kembali!
            </h1>

            <p>
              Senang melihatmu kembali.
              <br />
              Yuk, lanjutkan perjalanan
              <br />
              belajarmu bersama Citra Negara.
            </p>
          </div>
        </div>
      </section>

      {/* BAGIAN KANAN */}
      <section className="login-right">
        <div className="login-box">
          <form onSubmit={handleLogin}>
            {/* ERROR */}
            {error && (
              <div className="login-error">
                {error}
              </div>
            )}

            {/* EMAIL */}
            <div className="form-group">
              <label htmlFor="email">
                Email
              </label>

              <div className="input-container">
                <span className="input-icon">
                  ♙
                </span>

                <input
                  id="email"
                  type="email"
                  placeholder="Masukkan email kamu"
                  value={email}
                  onChange={(e) =>
                    setEmail(e.target.value)
                  }
                  required
                />
              </div>
            </div>

            {/* PASSWORD */}
            <div className="form-group">
              <label htmlFor="password">
                Kata Sandi
              </label>

              <div className="input-container">
                <span className="input-icon">
                  🔒
                </span>

                <input
                  id="password"
                  type={
                    showPassword ? "text" : "password"
                  }
                  placeholder="••••••••••"
                  value={password}
                  onChange={(e) =>
                    setPassword(e.target.value)
                  }
                  required
                />

                <button
                  type="button"
                  className="password-eye"
                  onClick={() =>
                    setShowPassword(!showPassword)
                  }
                >
                  ◉
                </button>
              </div>
            </div>

            {/* REMEMBER + FORGOT */}
            <div className="login-options">
              <label className="remember-me">
                <input
                  type="checkbox"
                  checked={remember}
                  onChange={(e) =>
                    setRemember(e.target.checked)
                  }
                />

                <span>Ingat saya</span>
              </label>

              <button
                type="button"
                className="forgot-button"
                onClick={() => {
                  alert(
                    "Fitur lupa kata sandi belum tersedia."
                  );
                }}
              >
                Lupa kata sandi?
              </button>
            </div>

            {/* LOGIN BUTTON */}
            <button
              type="submit"
              className="login-button"
              disabled={loading}
            >
              <span>
                {loading
                  ? "Memproses..."
                  : "Masuk ke Akun"}
              </span>

              {!loading && (
                <span className="arrow">
                  →
                </span>
              )}
            </button>
          </form>
        </div>
      </section>
    </main>
  );
}
