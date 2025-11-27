import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { login } from "../store/redux/authSlice";
import { useNavigate, Link } from "react-router-dom";
import useBodyClass from "../hooks/useBodyClass";

export default function Login() {
  useBodyClass("masuk"); // background image

  const [form, setForm] = useState({ email: "", password: "" });
  const { error } = useSelector((s) => s.auth);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    const res = await dispatch(login(form));
    if (res.meta.requestStatus === "fulfilled") navigate("/movies");
  };

  return (
    <div className="container">
      <div className="login-card">
        <img src="/assets/Logo.png" alt="Chill Logo" />

        <div className="container_title">
          <h3>Masuk</h3>
          <h5>Selamat datang kembali!</h5>
        </div>

        <form onSubmit={submit}>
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

          {error && <p className="text-error">{error}</p>}

          <div className="link-row">
            <p className="link-text">
              Belum punya akun?{" "}
              <Link className="daftar" to="/register">
                Daftar
              </Link>
            </p>
          </div>

          <button type="submit">Masuk</button>
        </form>
      </div>
    </div>
  );
}
