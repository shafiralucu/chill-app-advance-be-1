import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { register } from "../store/redux/authSlice";
import { Link } from "react-router-dom";
import useBodyClass from "../hooks/useBodyClass";

export default function Register() {
  useBodyClass("daftar");

  const [form, setForm] = useState({
    full_name: "",
    username: "",
    email: "",
    password: "",
  });
  const { message, error } = useSelector((s) => s.auth);
  const dispatch = useDispatch();

  const submit = (e) => {
    e.preventDefault();
    dispatch(register(form));
  };

  return (
    <div className="container">
      <div className="login-card">
        <img src="/assets/Logo.png" alt="Chill Logo" />

        <div className="container_title">
          <h3>Daftar</h3>
          <h5>Buat akun Chill App kamu</h5>
        </div>

        <form onSubmit={submit}>
          <label>Nama Lengkap</label>
          <input
            type="text"
            placeholder="Masukkan nama lengkap"
            value={form.full_name}
            onChange={(e) =>
              setForm((prev) => ({ ...prev, full_name: e.target.value }))
            }
            required
          />

          <label>Username</label>
          <input
            type="text"
            placeholder="Masukkan username"
            value={form.username}
            onChange={(e) =>
              setForm((prev) => ({ ...prev, username: e.target.value }))
            }
            required
          />

          <label>Email</label>
          <input
            type="email"
            placeholder="Masukkan email"
            value={form.email}
            onChange={(e) =>
              setForm((prev) => ({ ...prev, email: e.target.value }))
            }
            required
          />

          <label>Kata Sandi</label>
          <input
            type="password"
            placeholder="Masukkan kata sandi"
            value={form.password}
            onChange={(e) =>
              setForm((prev) => ({ ...prev, password: e.target.value }))
            }
            required
          />

          {message && <p className="text-success">{message}</p>}
          {error && <p className="text-error">{error}</p>}

          <p className="link-text" style={{ marginTop: 8 }}>
            Sudah punya akun?{" "}
            <Link className="daftar" to="/login">
              Masuk
            </Link>
          </p>

          <button type="submit">Buat Akun</button>
          
        </form>
      </div>
    </div>
  );
  
}
