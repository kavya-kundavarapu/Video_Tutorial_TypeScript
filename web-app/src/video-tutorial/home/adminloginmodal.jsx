// import { useFormik } from "formik";
// import axios from "axios";
// import { useNavigate } from "react-router-dom";
// import { Modal } from "bootstrap";

// export function AdminLoginModal() {
//   const navigate = useNavigate();

//   const formik = useFormik({
//     initialValues: { admin_id: "", password: "" },
//     onSubmit: (admin) => {
//       axios.get("http://127.0.0.1:5050/get-admin").then((res) => {
//         const result = res.data.find(
//           (a: any) => a.admin_id === admin.admin_id
//         );

//         if (result && result.password === admin.password) {
//           const modalEl = document.getElementById("adminLoginModal");
//           Modal.getInstance(modalEl!)?.hide();

//           document.body.classList.remove("modal-open");
//           document.querySelector(".modal-backdrop")?.remove();

//           navigate("/admin-dashboard");
//         } else {
//           alert("Invalid admin credentials");
//         }
//       });
//     },
//   });

//   return (
//     <div className="modal fade" id="adminLoginModal" tabIndex={-1}>
//       <div className="modal-dialog modal-dialog-centered">
//         <div className="modal-content">
//           <div className="modal-header">
//             <h5>Admin Login</h5>
//             <button className="btn-close" data-bs-dismiss="modal"></button>
//           </div>

//           <div className="modal-body">
//             <form onSubmit={formik.handleSubmit}>
//               <input
//                 className="form-control mb-2"
//                 placeholder="Admin ID"
//                 name="admin_id"
//                 onChange={formik.handleChange}
//               />
//               <input
//                 type="password"
//                 className="form-control mb-3"
//                 placeholder="Password"
//                 name="password"
//                 onChange={formik.handleChange}
//               />

//               <button className="btn btn-warning w-100">Login</button>
//             </form>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }
