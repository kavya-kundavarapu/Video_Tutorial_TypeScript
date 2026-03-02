import { useCookies } from "react-cookie";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { useState } from "react";
import { Modal } from "bootstrap";

export function AdminLogin() {
  const [cookies, setCookie] = useCookies(["admin_id"]);
  const navigate = useNavigate();
  const [adminId, setAdminId] = useState("");
  const [password, setPassword] = useState("");

  function handleAdminLogin() {
    axios.get("http://127.0.0.1:5050/get-admin").then((response) => {
      const admin = response.data.find(
        (a: any) => a.admin_id === adminId && a.password === password,
      );

      if (admin) {
        setCookie("admin_id", admin.admin_id);

        const modalEl = document.getElementById("adminLoginModal");
        Modal.getInstance(modalEl!)?.hide();

        // ✅ FULL CLEANUP (same as UserLogin)
        document.body.classList.remove("modal-open");
        document.body.style.removeProperty("padding-right");
        document.querySelector(".modal-backdrop")?.remove();

        navigate("/admin-dashboard");
      } else {
        alert("Invalid Admin Credentials");
      }
    });
  }

  return (
    <div className="modal fade  " id="adminLoginModal" tabIndex={-1}>
      <div className="modal-dialog">
        <div className="modal-content">
          <div className="modal-header">
            <h5>Admin Login</h5>
            <button className="btn-close" data-bs-dismiss="modal"></button>
          </div>

          <div className="modal-body">
            <input
              type="text"
              placeholder="Admin ID"
              className="form-control mb-2"
              onChange={(e) => setAdminId(e.target.value)}
            />

            <input
              type="password"
              placeholder="Password"
              className="form-control mb-3"
              onChange={(e) => setPassword(e.target.value)}
            />

            <button
              className="btn btn-primary w-100"
              onClick={handleAdminLogin}
            >
              Login
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
