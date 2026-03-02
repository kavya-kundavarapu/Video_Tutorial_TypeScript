// import { useFormik } from "formik";
// import axios from "axios";
// import { useCookies } from "react-cookie";
// import { useNavigate } from "react-router-dom";
// import { Modal } from "bootstrap";

// export function UserLoginModal() {
//   const [, setCookie] = useCookies(["userid"]);
//   const navigate = useNavigate();

//   const formik = useFormik({
//     initialValues: { userId: "", password: "" },
//     onSubmit: (user) => {
//       axios.get("http://127.0.0.1:5050/get-users").then((res) => {
//         const result = res.data.find(
//           (u: any) => u.userId === user.userId
//         );

//         if (result && result.password === user.password) {
//           setCookie("userid", user.userId);

//           const modalEl = document.getElementById("userLoginModal");
//           Modal.getInstance(modalEl!)?.hide();

//           document.body.classList.remove("modal-open");
//           document.querySelector(".modal-backdrop")?.remove();

//           navigate("/user-dashboard");
//         } else {
//           alert("Invalid credentials");
//         }
//       });
//     },
//   });

//   return (
//     <div className="modal fade" id="userLoginModal" tabIndex={-1}>
//       <div className="modal-dialog modal-dialog-centered">
//         <div className="modal-content">
//           <div className="modal-header">
//             <h5>User Login</h5>
//             <button className="btn-close" data-bs-dismiss="modal"></button>
//           </div>

//           <div className="modal-body">
//             <form onSubmit={formik.handleSubmit}>
//               <input
//                 className="form-control mb-2"
//                 placeholder="User ID"
//                 name="userId"
//                 onChange={formik.handleChange}
//               />
//               <input
//                 type="password"
//                 className="form-control mb-3"
//                 placeholder="Password"
//                 name="password"
//                 onChange={formik.handleChange}
//               />

//               <button className="btn btn-primary w-100">Login</button>
//             </form>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }
