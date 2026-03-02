// import { BrowserRouter, Route, Routes } from "react-router-dom";
// import { Home } from "./video-tutorial/user/home";
// import { AdminLogin } from "./video-tutorial/Admin/admin-login";
// // import { DeleteVideo } from "./video-tutorial/Admin/delete-video.tsx";
// import { UserLogin } from "./video-tutorial/user/userLogin.tsx";
// // import { UserLoginModal } from "./video-tutorial/home/userlogin.tsx";
// // import { AdminLoginModal } from "./video-tutorial/home/adminloginmodal";
// import { UserRegistration } from "./video-tutorial/user/userRegister.tsx";
// import { UserDashBoard } from "./video-tutorial/user/user-dashboard.tsx";
// import { AddVideo } from "./video-tutorial/Admin/add-video.tsx";
// import { EditVideo } from "./video-tutorial/Admin/edit-video.tsx";
// import { AdminDashboard } from "./video-tutorial/Admin/admin-dashboard.tsx";
// import { UserLoginError } from "./video-tutorial/user/user-login-error.tsx";
// import { WatchVideo } from "./video-tutorial/user/watchVideo.tsx";
// import { Archive } from "./video-tutorial/archive/archive.tsx";
// import { ToastContainer } from "react-toastify";
// import "react-toastify/dist/ReactToastify.css";
// import { DeleteVideo } from "./video-tutorial/Admin/delete-video.tsx";
// // import { AppHeader } from "./video-tutorial/AppHeader.tsx";
// // import { Archive } from "./video-tutorial/archive/Archive";

// export function Index() {
//   return (
//     <>
//       <BrowserRouter>
//         <ToastContainer />
//         <div className="container-fluid">
//           <h1 className="d-flex justify-content-center mt-5">
//             Video tutorials
//           </h1>
//           <section>
//             <Routes>
//               <Route path="/" element={<Home />}></Route>
//               {/* //must use / as..., absolute path at beginning otherwise it wont work navigation */}
//               <Route path="/user-login" element={<UserLogin />}></Route>
//               <Route path="/admin-login" element={<AdminLogin />}></Route>
//               <Route path="/delete-video/:id" element={<DeleteVideo />}></Route>
//               <Route path="/add-video" element={<AddVideo />}></Route>
//               <Route path="/edit-video/:id" element={<EditVideo />}></Route>
//               <Route
//                 path="/admin-dashboard"
//                 element={<AdminDashboard />}
//               ></Route>
//               <Route
//                 path="/user-register"
//                 element={<UserRegistration />}
//               ></Route>
//               <Route path="/user-dashboard" element={<UserDashBoard />}></Route>
//               <Route path="/watch/:id" element={<WatchVideo />} />
//               <Route path="/archive" element={<Archive />} />
//               <Route
//                 path="/user-login-error"
//                 element={<UserLoginError />}
//               ></Route>
//             </Routes>
//           </section>
//         </div>
//       </BrowserRouter>
//       {/* <AppHeader /> */}
//     </>
//   );
// }
///new one..
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Home } from "./video-tutorial/user/home";
import { AdminLogin } from "./video-tutorial/Admin/admin-login";
import { UserLogin } from "./video-tutorial/user/userLogin";
import { UserRegistration } from "./video-tutorial/user/userRegister";
import { UserDashBoard } from "./video-tutorial/user/user-dashboard";
import { AddVideo } from "./video-tutorial/Admin/add-video";
import { EditVideo } from "./video-tutorial/Admin/edit-video";
import { AdminDashboard } from "./video-tutorial/Admin/admin-dashboard";
import { UserLoginError } from "./video-tutorial/user/user-login-error";
import { WatchVideo } from "./video-tutorial/user/watchVideo";
import { Archive } from "./video-tutorial/archive/archive";
import { DeleteVideo } from "./video-tutorial/Admin/delete-video";

import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

export function Index() {
  return (
    <BrowserRouter>
      <ToastContainer position="top-right" />

      {/* APP HEADER */}
      <header className="py-3 shadow-sm bg-white">
        <div className="container d-flex align-items-center gap-3">
          <i className="bi bi-camera-video-fill text-primary fs-4"></i>
          <h5 className="mb-0 fw-semibold">Video Tutorials Platform</h5>
        </div>
      </header>

      {/* APP CONTENT */}
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/user-login" element={<UserLogin />} />
          <Route path="/admin-login" element={<AdminLogin />} />
          <Route path="/user-register" element={<UserRegistration />} />
          <Route path="/user-dashboard" element={<UserDashBoard />} />
          <Route path="/admin-dashboard" element={<AdminDashboard />} />
          <Route path="/add-video" element={<AddVideo />} />
          <Route path="/edit-video/:id" element={<EditVideo />} />
          <Route path="/delete-video/:id" element={<DeleteVideo />} />
          <Route path="/watch/:id" element={<WatchVideo />} />
          <Route path="/archive" element={<Archive />} />
          <Route path="/user-login-error" element={<UserLoginError />} />
        </Routes>
      </main>
    </BrowserRouter>
  );
}
