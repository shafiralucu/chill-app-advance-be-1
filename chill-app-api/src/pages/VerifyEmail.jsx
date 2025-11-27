import { useEffect, useState } from "react";
import { useSearchParams, Link } from "react-router-dom";
import api from "../services/api";

export default function VerifyEmail() {
  const [params] = useSearchParams();
  const [msg, setMsg] = useState("Verifying...");

  useEffect(() => {
    (async () => {
      try {
        const { data } = await api.get(
          `/verify-email?token=${params.get("token")}`
        );
        setMsg(data.message || "Email verified successfully.");
      } catch (e) {
        setMsg(e.response?.data?.error || "Invalid or expired verification token.");
      }
    })();
  }, [params]);

  return (
    <div className="page-wrap">
      <h2 className="page-title">{msg}</h2>
      <p className="text-muted">
        You can now <Link to="/login">login</Link>.
      </p>
    </div>
  );
}
