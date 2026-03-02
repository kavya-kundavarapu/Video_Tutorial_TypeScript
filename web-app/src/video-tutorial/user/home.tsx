// import { UserLogin } from "../user/userLogin";
// import { AdminLogin } from "../Admin/admin-login";

// export function Home() {
//   return (
//     <div className="container vh-100 d-flex align-items-center justify-content-center">
//       <div className="card p-4 shadow-sm" style={{ width: "420px" }}>
//         <h4 className="text-center mb-4">Welcome</h4>

//         <div className="d-flex justify-content-between gap-3">
//           {/* USER */}
//           <button
//             className="btn btn-primary w-100"
//             data-bs-toggle="modal"
//             data-bs-target="#userLoginModal"
//           >
//             <i className="bi bi-person me-1"></i> User Login
//           </button>

//           {/* ADMIN */}
//           <button
//             className="btn btn-outline-secondary w-100"
//             data-bs-toggle="modal"
//             data-bs-target="#adminLoginModal"
//           >
//             <i className="bi bi-shield-lock me-1"></i> Admin Login
//           </button>
//         </div>

//         <div className="text-center mt-3">
//           <a href="/user-register" className="text-decoration-none">
//             New user? Register here
//           </a>
//         </div>
//       </div>

//       {/* 🔥 BOTH MODALS LIVE HERE */}
//       <UserLogin />
//       <AdminLogin />
//     </div>
//   );
// }
import { UserLogin } from "../user/userLogin";
import { AdminLogin } from "../Admin/admin-login";

export function Home() {
  return (
    <div
      className="vh-100 d-flex align-items-center justify-content-center"
      style={{
        background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
      }}
    >
      <div
        className="card shadow-lg border-0"
        style={{ width: "460px", borderRadius: "14px" }}
      >
        <div className="card-body p-4">
          {/* TITLE */}
          <div className="text-center mb-4">
            <div
              className="rounded-circle bg-primary text-white d-inline-flex align-items-center justify-content-center mb-3"
              style={{ width: "60px", height: "60px" }}
            >
              <i className="bi bi-play-btn-fill fs-3"></i>
            </div>

            <h4 className="fw-bold mb-1">Video Tutorials</h4>
            <small className="text-muted">Learn • Watch • Save • Grow</small>
          </div>

          {/* LOGIN BUTTONS */}
          <div className="d-grid gap-3">
            <button
              className="btn btn-primary btn-lg"
              data-bs-toggle="modal"
              data-bs-target="#userLoginModal"
            >
              <i className="bi bi-person-circle me-2"></i>
              Continue as User
            </button>

            <button
              className="btn btn-outline-dark btn-lg"
              data-bs-toggle="modal"
              data-bs-target="#adminLoginModal"
            >
              <i className="bi bi-shield-lock-fill me-2"></i>
              Continue as Admin
            </button>
          </div>

          {/* REGISTER */}
          <div className="text-center mt-4">
            <small className="text-muted">New here?</small>
            <br />
            <a
              href="/user-register"
              className="fw-semibold text-decoration-none"
            >
              Create a User Account →
            </a>
          </div>
        </div>
      </div>

      {/* MODALS (UNCHANGED) */}
      <UserLogin />
      <AdminLogin />
    </div>
  );
}
