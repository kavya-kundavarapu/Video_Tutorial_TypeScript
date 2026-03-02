// ///////////////////////all are fine but archieve is not working...........////////////////

// import { useCookies } from "react-cookie";
// import { useDispatch } from "react-redux";
// import { useEffect, useRef, useState } from "react";
// import axios from "axios";
// import { addToSaveList, removeFromSaveList } from "../slicers/video-slicer";
// import { useNavigate } from "react-router-dom";
// import { useSelector } from "react-redux";
// import type { RootState } from "../store/store";
// import { toast } from "react-toastify";

// interface VideoContract {
//   video_id: number;
//   title: string;
//   description: string;
//   url: string;
//   views: number;
//   likes: number;
// }

// export function UserDashBoard() {
//   const [cookies, , removeCookie] = useCookies(["userid"]);
//   const [videos, setVideos] = useState<VideoContract[]>([]);
//   const [playingVideo, setPlayingVideo] = useState<number | null>(null);

//   const dispatch = useDispatch();
//   const navigate = useNavigate();

//   // ✅ viewed videos (count view once)
//   const viewedVideos = useRef<Set<number>>(new Set());

//   // ⏱️ timer
//   const viewTimer = useRef<NodeJS.Timeout | null>(null);

//   // 👍 👎 reactions
//   const [reactions, setReactions] = useState<
//     Record<number, "like" | "dislike" | null>
//   >({});
//   const archivedCount = useSelector(
//     (state: RootState) => state.videos.archivedVideos.length,
//   );
//   // const isArchived = archivedVideos.some((v) => v.video_id === video.video_id);

//   // 📥 Load videos
//   useEffect(() => {
//     if (!cookies.userid) {
//       navigate("/user-login");
//       return;
//     }

//     axios.get("http://127.0.0.1:5050/get-videos").then((res) => {
//       setVideos(res.data);
//     });
//   }, []);

//   // ▶️ PLAY VIDEO + VIEW COUNT (UPDATED LOGIC)
//   function handleVideoClick(video: VideoContract) {
//     if (viewTimer.current) {
//       clearTimeout(viewTimer.current);
//     }

//     setPlayingVideo(video.video_id);

//     if (viewedVideos.current.has(video.video_id)) return;

//     viewTimer.current = setTimeout(() => {
//       viewedVideos.current.add(video.video_id);

//       // backend
//       axios.put(`http://127.0.0.1:5050/update-view/${video.video_id}`);

//       // frontend
//       setVideos((prev) =>
//         prev.map((v) =>
//           v.video_id === video.video_id ? { ...v, views: v.views + 1 } : v,
//         ),
//       );
//     }, 2000);
//   }

//   function handleLike(videoId: number) {
//     if (reactions[videoId] === "like") return;

//     setReactions((prev) => ({
//       ...prev,
//       [videoId]: "like",
//     }));

//     setVideos((prev) =>
//       prev.map((v) =>
//         v.video_id === videoId ? { ...v, likes: v.likes + 1 } : v,
//       ),
//     );

//     axios.put(`http://127.0.0.1:5050/like/${videoId}`);
//   }

//   function handleDislike(videoId: number) {
//     if (reactions[videoId] === "dislike") return;

//     setReactions((prev) => ({
//       ...prev,
//       [videoId]: "dislike",
//     }));

//     setVideos((prev) =>
//       prev.map((v) =>
//         v.video_id === videoId ? { ...v, likes: v.likes - 1 } : v,
//       ),
//     );

//     axios.put(`http://127.0.0.1:5050/dislike/${videoId}`);
//   }

//   function handleArchive(video: VideoContract) {
//     // 1️⃣ Update Redux immediately (badge updates instantly)
//     dispatch(addToSaveList(video));

//     // 2️⃣ Backend call
//     axios.post("http://127.0.0.1:5050/archive-video", {
//       userId: cookies.userid,
//       video_id: video.video_id,
//       title: video.title,
//       url: video.url,
//     });

//     // 3️⃣ Toast with undo
//     toast.success(
//       ({ closeToast }) => (
//         <div>
//           Video archived
//           <button
//             className="btn btn-link btn-sm ms-2"
//             onClick={() => {
//               undoArchive(video.video_id);
//               closeToast();
//             }}
//           >
//             Undo
//           </button>
//         </div>
//       ),
//       { autoClose: 5000 },
//     );
//   }

//   function undoArchive(videoId: number) {
//     // 1️⃣ Optimistic UI update
//     dispatch(removeFromSaveList(videoId));

//     // 2️⃣ Backend sync
//     axios.delete(
//       `http://127.0.0.1:5050/remove-archive/${cookies.userid}/${videoId}`,
//     );

//     toast.info("Archive undone");
//   }

//   // 🚪 SIGN OUT
//   function handleSignout() {
//     removeCookie("userid");
//     navigate("/");
//   }

//   return (
//     <div className="container mt-3">
//       {/* 🔝 NAVBAR */}
//       <nav className="d-flex justify-content-between align-items-center">
//         <h4>{cookies.userid} Dashboard</h4>

//         <div>
//           <button
//             className="btn btn-outline-primary position-relative me-2"
//             onClick={() => navigate("/archive")}
//           >
//             Archive
//             {archivedCount > 0 && (
//               <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger">
//                 {archivedCount}
//               </span>
//             )}
//           </button>

//           <button className="btn btn-link" onClick={handleSignout}>
//             Sign Out
//           </button>
//         </div>
//       </nav>

//       {/* 🎥 VIDEOS */}
//       <section className="d-flex flex-wrap mt-4">
//         {videos.map((video) => (
//           <div
//             key={video.video_id}
//             className="card m-2"
//             style={{ width: "260px" }}
//           >
//             {/* VIDEO CLICK AREA */}
//             <div
//               onClick={() => handleVideoClick(video)}
//               style={{ cursor: "pointer" }}
//             >
//               <iframe
//                 src={
//                   playingVideo === video.video_id
//                     ? `${video.url}?autoplay=1`
//                     : video.url
//                 }
//                 width="100%"
//                 height="180"
//                 title={video.title}
//                 allow="autoplay"
//                 style={{
//                   pointerEvents:
//                     playingVideo === video.video_id ? "auto" : "none",
//                 }}
//               />
//             </div>

//             <div className="card-body">
//               <h6>{video.title}</h6>
//               <p>{video.description}</p>
//             </div>

//             <div className="card-footer d-flex justify-content-between align-items-center">
//               {/* 👍 👎 */}
//               <div>
//                 <button
//                   className="btn btn-success bi bi-hand-thumbs-up"
//                   disabled={reactions[video.video_id] === "dislike"}
//                   onClick={() => handleLike(video.video_id)}
//                 ></button>

//                 <button
//                   className="btn btn-danger bi bi-hand-thumbs-down ms-2"
//                   disabled={reactions[video.video_id] === "like"}
//                   onClick={() => handleDislike(video.video_id)}
//                 ></button>

//                 <span className="ms-2">{video.likes}</span>
//               </div>

//               {/* 👁️ */}
//               <span className="bi bi-eye"> {video.views}</span>

//               {/* 💾 */}
//               <button
//                 className="btn btn-primary bi bi-floppy"
//                 onClick={() => handleArchive(video)}
//               ></button>
//             </div>
//           </div>
//         ))}
//       </section>
//     </div>
//   );
// }

/////////new trial////////
// import { useCookies } from "react-cookie";
// import { useDispatch, useSelector } from "react-redux";
// import { useEffect, useRef, useState } from "react";
// import axios from "axios";
// import {
//   addToSaveList,
//   removeFromSaveList,
//   setArchiveList,
// } from "../slicers/video-slicer";
// import { useNavigate } from "react-router-dom";
// import type { RootState } from "../store/store";
// import { toast } from "react-toastify";

// interface VideoContract {
//   category_id: number;
//   video_id: number;
//   title: string;
//   description: string;
//   url: string;
//   views: number;
//   likes: number;
// }

// export function UserDashBoard() {
//   const [cookies, , removeCookie] = useCookies(["userid"]);
//   const [videos, setVideos] = useState<VideoContract[]>([]);
//   const [playingVideo, setPlayingVideo] = useState<number | null>(null);

//   // ⭐ NEW
//   const [categories, setCategories] = useState<number[]>([]);
//   const [selectedCategory, setSelectedCategory] = useState<number | null>(null);

//   const dispatch = useDispatch();
//   const navigate = useNavigate();

//   const archivedCount = useSelector(
//     (state: RootState) => state.videos.archivedVideos.length,
//   );

//   // viewed videos
//   const viewedVideos = useRef<Set<number>>(new Set());
//   const viewTimer = useRef<NodeJS.Timeout | null>(null);

//   const [reactions, setReactions] = useState<
//     Record<number, "like" | "dislike" | null>
//   >({});

//   // 🔹 AUTH + LOAD VIDEOS
//   useEffect(() => {
//     if (!cookies.userid) {
//       navigate("/user-login");
//       return;
//     }

//     axios.get("http://127.0.0.1:5050/get-videos").then((res) => {
//       setVideos(res.data);
//     });

//     // 🔹 LOAD ARCHIVED VIDEOS INTO REDUX (FIX)
//     axios
//       .get(`http://127.0.0.1:5050/get-archive/${cookies.userid}`)
//       .then((res) => {
//         dispatch(setArchiveList(res.data));
//       });
//   }, []);

//   // 🔹 CREATE CATEGORY LIST FROM VIDEOS (ADMIN DRIVEN)
//   useEffect(() => {
//     if (videos.length > 0) {
//       const uniqueCategories = [...new Set(videos.map((v) => v.category_id))];
//       setCategories(uniqueCategories);
//     }
//   }, [videos]);

//   // 🔹 FILTER VIDEOS
//   const filteredVideos = selectedCategory
//     ? videos.filter((v) => v.category_id === selectedCategory)
//     : videos;

//   // ▶️ PLAY + VIEW COUNT
//   function handleVideoClick(video: VideoContract) {
//     if (viewTimer.current) clearTimeout(viewTimer.current);

//     setPlayingVideo(video.video_id);

//     if (viewedVideos.current.has(video.video_id)) return;

//     viewTimer.current = setTimeout(() => {
//       viewedVideos.current.add(video.video_id);

//       axios.put(`http://127.0.0.1:5050/update-view/${video.video_id}`);

//       setVideos((prev) =>
//         prev.map((v) =>
//           v.video_id === video.video_id ? { ...v, views: v.views + 1 } : v,
//         ),
//       );
//     }, 2000);
//   }

//   function handleLike(videoId: number) {
//     if (reactions[videoId] === "like") return;

//     setReactions((prev) => ({ ...prev, [videoId]: "like" }));

//     setVideos((prev) =>
//       prev.map((v) =>
//         v.video_id === videoId ? { ...v, likes: v.likes + 1 } : v,
//       ),
//     );

//     axios.put(`http://127.0.0.1:5050/like/${videoId}`);
//   }

//   function handleDislike(videoId: number) {
//     if (reactions[videoId] === "dislike") return;

//     setReactions((prev) => ({ ...prev, [videoId]: "dislike" }));

//     setVideos((prev) =>
//       prev.map((v) =>
//         v.video_id === videoId ? { ...v, likes: v.likes - 1 } : v,
//       ),
//     );

//     axios.put(`http://127.0.0.1:5050/dislike/${videoId}`);
//   }

//   function handleArchive(video: VideoContract) {
//     dispatch(addToSaveList(video));

//     axios.post("http://127.0.0.1:5050/archive-video", {
//       userId: cookies.userid,
//       video_id: video.video_id,
//       title: video.title,
//       url: video.url,
//     });

//     toast.success("Video archived");
//   }

//   function undoArchive(videoId: number) {
//     dispatch(removeFromSaveList(videoId));
//     axios.delete(
//       `http://127.0.0.1:5050/remove-archive/${cookies.userid}/${videoId}`,
//     );
//   }

//   function handleSignout() {
//     removeCookie("userid");
//     navigate("/");
//   }

//   return (
//     <div className="container mt-3">
//       {/* NAVBAR */}
//       <nav className="d-flex justify-content-between align-items-center">
//         <h4>{cookies.userid} Dashboard</h4>

//         <div>
//           <button
//             className="btn btn-outline-primary position-relative me-2"
//             onClick={() => navigate("/archive")}
//           >
//             Archive
//             {archivedCount > 0 && (
//               <span className="badge bg-danger position-absolute top-0 start-100 translate-middle">
//                 {archivedCount}
//               </span>
//             )}
//           </button>

//           <button className="btn btn-link" onClick={handleSignout}>
//             Sign Out
//           </button>
//         </div>
//       </nav>

//       {/* MAIN CONTENT  working with categories*/}
//       <div className="row mt-4">
//         {/* CATEGORY SIDEBAR */}
//         {/* <aside className="col-3">
//           <ul className="list-group">
//             <li
//               className={`list-group-item ${!selectedCategory && "active"}`}
//               onClick={() => setSelectedCategory(null)}
//               style={{ cursor: "pointer" }}
//             >
//               All Videos
//             </li>

//             {categories.map((cat) => (
//               <li
//                 key={cat}
//                 className={`list-group-item ${
//                   selectedCategory === cat && "active"
//                 }`}
//                 onClick={() => setSelectedCategory(cat)}
//                 style={{ cursor: "pointer" }}
//               >
//                 Category {cat}
//               </li>
//             ))}
//           </ul>
//         </aside> */}
//         <aside className="col-3">
//           <ul className="list-group">
//             <li
//               className={`list-group-item ${!selectedCategory && "active"}`}
//               onClick={() => setSelectedCategory(null)}
//               style={{ cursor: "pointer" }}
//             >
//               All Videos
//             </li>

//             {categories.map((cat) => (
//               <li
//                 key={cat}
//                 className={`list-group-item ${
//                   selectedCategory === cat ? "active" : ""
//                 }`}
//                 onClick={() => setSelectedCategory(cat)}
//                 style={{ cursor: "pointer" }}
//               >
//                 Category {cat}
//               </li>
//             ))}
//           </ul>
//         </aside>

//         {/* VIDEOS */}
//         <section className="col-9 d-flex flex-wrap">
//           {filteredVideos.map((video) => (
//             <div
//               key={video.video_id}
//               className="card m-2"
//               style={{ width: 260 }}
//             >
//               <div onClick={() => handleVideoClick(video)}>
//                 <iframe
//                   src={
//                     playingVideo === video.video_id
//                       ? `${video.url}?autoplay=1`
//                       : video.url
//                   }
//                   width="100%"
//                   height="180"
//                   allow="autoplay"
//                 />
//               </div>

//               <div className="card-body">
//                 <h6>{video.title}</h6>
//                 <p>{video.description}</p>
//               </div>

//               <div className="card-footer d-flex justify-content-between">
//                 <div>
//                   <button
//                     className="btn btn-success bi bi-hand-thumbs-up"
//                     onClick={() => handleLike(video.video_id)}
//                   ></button>

//                   <button
//                     className="btn btn-danger bi bi-hand-thumbs-down ms-2"
//                     onClick={() => handleDislike(video.video_id)}
//                   ></button>

//                   <span className="ms-2">{video.likes}</span>
//                 </div>

//                 <span className="bi bi-eye"> {video.views}</span>

//                 <button
//                   className="btn btn-primary bi bi-floppy"
//                   onClick={() => handleArchive(video)}
//                 ></button>
//               </div>
//             </div>
//           ))}
//         </section>
//       </div>
//     </div>
//   );
// }
////////one more trial//////////////
// import { useCookies } from "react-cookie";
// import { useDispatch, useSelector } from "react-redux";
// import { useEffect, useRef, useState } from "react";
// import axios from "axios";
// import {
//   addToSaveList,
//   removeFromSaveList,
//   setArchiveList,
// } from "../slicers/video-slicer";
// import { useNavigate } from "react-router-dom";
// import type { RootState } from "../store/store";
// import { toast } from "react-toastify";

// /* ---------------- INTERFACES ---------------- */

// interface VideoContract {
//   video_id: number;
//   title: string;
//   description: string;
//   url: string;
//   views: number;
//   likes: number;
//   category_id: number;
// }

// interface CategoryContract {
//   category_id: number;
//   category_name: string;
// }

// /* ---------------- COMPONENT ---------------- */

// export function UserDashBoard() {
//   const [cookies, , removeCookie] = useCookies(["userid"]);
//   const navigate = useNavigate();
//   const dispatch = useDispatch();

//   const [videos, setVideos] = useState<VideoContract[]>([]);
//   const [categories, setCategories] = useState<CategoryContract[]>([]);
//   const [selectedCategory, setSelectedCategory] = useState<number | null>(null);
//   const [playingVideo, setPlayingVideo] = useState<number | null>(null);

//   const archivedCount = useSelector(
//     (state: RootState) => state.videos.archivedVideos.length,
//   );

//   /* ---------------- VIEW COUNT ---------------- */

//   const viewedVideos = useRef<Set<number>>(new Set());
//   const viewTimer = useRef<NodeJS.Timeout | null>(null);

//   /* ---------------- LIKE / DISLIKE ---------------- */

//   const [reactions, setReactions] = useState<
//     Record<number, "like" | "dislike" | null>
//   >({});

//   /* ---------------- AUTH + LOAD DATA ---------------- */

//   useEffect(() => {
//     if (!cookies.userid) {
//       navigate("/user-login");
//       return;
//     }

//     // Load videos
//     axios.get("http://127.0.0.1:5050/get-videos").then((res) => {
//       setVideos(res.data);
//     });

//     // Load categories (ADMIN DRIVEN)
//     axios.get("http://127.0.0.1:5050/get-categories").then((res) => {
//       setCategories(res.data);
//     });

//     // Load archived videos
//     axios
//       .get(`http://127.0.0.1:5050/get-archive/${cookies.userid}`)
//       .then((res) => {
//         dispatch(setArchiveList(res.data));
//       });
//   }, []);

//   /* ---------------- FILTERED VIDEOS ---------------- */

//   const filteredVideos = selectedCategory
//     ? videos.filter((v) => v.category_id === selectedCategory)
//     : videos;

//   /* ---------------- HANDLERS ---------------- */

//   function handleVideoClick(video: VideoContract) {
//     if (viewTimer.current) clearTimeout(viewTimer.current);

//     setPlayingVideo(video.video_id);

//     if (viewedVideos.current.has(video.video_id)) return;

//     viewTimer.current = setTimeout(() => {
//       viewedVideos.current.add(video.video_id);

//       axios.put(`http://127.0.0.1:5050/update-view/${video.video_id}`);

//       setVideos((prev) =>
//         prev.map((v) =>
//           v.video_id === video.video_id ? { ...v, views: v.views + 1 } : v,
//         ),
//       );
//     }, 2000);
//   }

//   function handleLike(videoId: number) {
//     if (reactions[videoId] === "like") return;

//     setReactions((prev) => ({ ...prev, [videoId]: "like" }));

//     setVideos((prev) =>
//       prev.map((v) =>
//         v.video_id === videoId ? { ...v, likes: v.likes + 1 } : v,
//       ),
//     );

//     axios.put(`http://127.0.0.1:5050/like/${videoId}`);
//   }

//   function handleDislike(videoId: number) {
//     if (reactions[videoId] === "dislike") return;

//     setReactions((prev) => ({ ...prev, [videoId]: "dislike" }));

//     setVideos((prev) =>
//       prev.map((v) =>
//         v.video_id === videoId ? { ...v, likes: v.likes - 1 } : v,
//       ),
//     );

//     axios.put(`http://127.0.0.1:5050/dislike/${videoId}`);
//   }

//   // function handleArchive(video: VideoContract) {
//   //   dispatch(addToSaveList(video));

//   //   axios.post("http://127.0.0.1:5050/archive-video", {
//   //     userId: cookies.userid,
//   //     video_id: video.video_id,
//   //     title: video.title,
//   //     url: video.url,
//   //   });

//   //   toast.success("Video archived");
//   // }
//   function handleArchive(video: VideoContract) {
//     dispatch(addToSaveList(video));

//     axios.post("http://127.0.0.1:5050/archive-video", {
//       userId: cookies.userid,
//       video_id: video.video_id,
//       title: video.title,
//       url: video.url,
//     });

//     toast.success(
//       ({ closeToast }) => (
//         <div>
//           Video archived
//           <button
//             className="btn btn-link btn-sm ms-2"
//             onClick={() => {
//               undoArchive(video.video_id);
//               closeToast();
//             }}
//           >
//             Undo
//           </button>
//         </div>
//       ),
//       { autoClose: 1000 },
//     );
//   }

//   function undoArchive(videoId: number) {
//     dispatch(removeFromSaveList(videoId));

//     axios.delete(
//       `http://127.0.0.1:5050/remove-archive/${cookies.userid}/${videoId}`,
//     );

//     toast.info("Archive undone");
//   }

//   function handleSignout() {
//     removeCookie("userid");
//     navigate("/");
//   }

//   /* ---------------- UI ---------------- */

//   return (
//     <div className="container mt-3">
//       {/* NAVBAR */}
//       <nav className="d-flex justify-content-between align-items-center">
//         <h4>{cookies.userid} Dashboard</h4>

//         <div>
//           <button
//             className="btn btn-outline-primary position-relative me-2"
//             onClick={() => navigate("/archive")}
//           >
//             Archive
//             {archivedCount > 0 && (
//               <span className="badge bg-danger position-absolute top-0 start-100 translate-middle">
//                 {archivedCount}
//               </span>
//             )}
//           </button>

//           <button className="btn btn-link" onClick={handleSignout}>
//             Sign Out
//           </button>
//         </div>
//       </nav>

//       <div className="row mt-4">
//         {/* CATEGORY SIDEBAR */}
//         <aside className="col-3">
//           <ul className="list-group">
//             <li
//               className={`list-group-item ${
//                 selectedCategory === null ? "active" : ""
//               }`}
//               onClick={() => setSelectedCategory(null)}
//               style={{ cursor: "pointer" }}
//             >
//               All Videos
//             </li>

//             {categories.map((cat) => (
//               <li
//                 key={cat.category_id}
//                 className={`list-group-item ${
//                   selectedCategory === cat.category_id ? "active" : ""
//                 }`}
//                 onClick={() => setSelectedCategory(cat.category_id)}
//                 style={{ cursor: "pointer" }}
//               >
//                 {cat.category_name}
//               </li>
//             ))}
//           </ul>
//         </aside>

//         {/* VIDEOS */}
//         <section className="col-9 d-flex flex-wrap">
//           {filteredVideos.map((video) => (
//             <div
//               key={video.video_id}
//               className="card m-2"
//               style={{ width: 260 }}
//             >
//               {/* <div onClick={() => handleVideoClick(video)}>
//                 <iframe
//                   src={
//                     playingVideo === video.video_id
//                       ? `${video.url}?autoplay=1`
//                       : video.url
//                   }
//                   width="100%"
//                   height="180"
//                   allow="autoplay"
//                 />
//               </div> */}

//               <div
//                 onClick={() => handleVideoClick(video)}
//                 style={{ cursor: "pointer" }}
//               >
//                 <iframe
//                   src={
//                     playingVideo === video.video_id
//                       ? `${video.url}?autoplay=1`
//                       : video.url
//                   }
//                   width="100%"
//                   height="180"
//                   allow="autoplay"
//                   style={{
//                     pointerEvents:
//                       playingVideo === video.video_id ? "auto" : "none",
//                   }}
//                 />
//               </div>

//               <div className="card-body">
//                 <h6>{video.title}</h6>
//                 <p>{video.description}</p>
//               </div>

//               <div className="card-footer d-flex justify-content-between">
//                 <div>
//                   <button
//                     className="btn btn-success bi bi-hand-thumbs-up"
//                     onClick={() => handleLike(video.video_id)}
//                   ></button>

//                   <button
//                     className="btn btn-danger bi bi-hand-thumbs-down ms-2"
//                     onClick={() => handleDislike(video.video_id)}
//                   ></button>

//                   <span className="ms-2">{video.likes}</span>
//                 </div>

//                 <span className="bi bi-eye"> {video.views}</span>

//                 <button
//                   className="btn btn-primary bi bi-floppy"
//                   onClick={() => handleArchive(video)}
//                 ></button>
//               </div>
//             </div>
//           ))}
//         </section>
//       </div>
//     </div>
//   );
// }
////////////////one final trial///////////////
import { useCookies } from "react-cookie";
import { useDispatch, useSelector } from "react-redux";
import { useEffect, useRef, useState } from "react";
import axios from "axios";
import { addToSaveList, setArchiveList } from "../slicers/video-slicer";
import { useNavigate } from "react-router-dom";
import type { RootState } from "../store/store";
import { toast } from "react-toastify";

/* ---------------- INTERFACES ---------------- */

interface VideoContract {
  video_id: number;
  title: string;
  description: string;
  url: string;
  views: number;
  likes: number;
  category_id: string;
}

interface CategoryContract {
  category_id: string;
  category_name: string;
}

/* ---------------- COMPONENT ---------------- */

export function UserDashBoard() {
  const [cookies, , removeCookie] = useCookies(["userid"]);
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const [videos, setVideos] = useState<VideoContract[]>([]);
  const [categories, setCategories] = useState<CategoryContract[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [playingVideo, setPlayingVideo] = useState<number | null>(null);
  const [searchText, setSearchText] = useState("");

  const archivedCount = useSelector(
    (state: RootState) => state.videos.archivedVideos.length,
  );
  const archiveTimers = useRef<Record<number, NodeJS.Timeout>>({});

  /* ---------------- VIEW COUNT ---------------- */

  const viewedVideos = useRef<Set<number>>(new Set());
  const viewTimer = useRef<NodeJS.Timeout | null>(null);

  /* ---------------- LIKE / DISLIKE ---------------- */

  const [reactions, setReactions] = useState<
    Record<number, "like" | "dislike" | null>
  >({});

  /* ---------------- AUTH + LOAD DATA ---------------- */

  useEffect(() => {
    if (!cookies.userid) {
      navigate("/user-login");
      return;
    }

    axios.get("http://127.0.0.1:5050/get-videos").then((res) => {
      setVideos(res.data);
    });

    axios.get("http://127.0.0.1:5050/get-categories").then((res) => {
      setCategories(res.data);
    });

    axios
      .get(`http://127.0.0.1:5050/get-archive/${cookies.userid}`)
      .then((res) => {
        dispatch(setArchiveList(res.data));
      });
  }, []);

  /* ---------------- FILTER ---------------- */

  // const filteredVideos = selectedCategory
  //   ? videos.filter((v) => v.category_id === selectedCategory)
  //   : videos;
  const filteredVideos = videos.filter((v) => {
    const matchCategory = selectedCategory
      ? v.category_id === selectedCategory
      : true;

    const matchSearch = v.title
      .toLowerCase()
      .includes(searchText.toLowerCase());

    return matchCategory && matchSearch;
  });

  /* ---------------- HANDLERS ---------------- */

  function handleVideoClick(video: VideoContract) {
    if (viewTimer.current) clearTimeout(viewTimer.current);

    setPlayingVideo(video.video_id);

    if (viewedVideos.current.has(video.video_id)) return;

    viewTimer.current = setTimeout(() => {
      viewedVideos.current.add(video.video_id);

      axios.put(`http://127.0.0.1:5050/update-view/${video.video_id}`);

      setVideos((prev) =>
        prev.map((v) =>
          v.video_id === video.video_id ? { ...v, views: v.views + 1 } : v,
        ),
      );
    }, 2000);
  }

  function handleLike(videoId: number) {
    if (reactions[videoId] === "like") return;

    setReactions((prev) => ({ ...prev, [videoId]: "like" }));

    setVideos((prev) =>
      prev.map((v) =>
        v.video_id === videoId ? { ...v, likes: v.likes + 1 } : v,
      ),
    );

    axios.put(`http://127.0.0.1:5050/like/${videoId}`);
  }

  function handleDislike(videoId: number) {
    if (reactions[videoId] === "dislike") return;

    setReactions((prev) => ({ ...prev, [videoId]: "dislike" }));

    setVideos((prev) =>
      prev.map((v) =>
        v.video_id === videoId ? { ...v, likes: v.likes - 1 } : v,
      ),
    );

    axios.put(`http://127.0.0.1:5050/dislike/${videoId}`);
  }

  function handleArchive(video: VideoContract) {
    // optimistic redux update (same as now)
    dispatch(addToSaveList(video));

    // delay backend save
    const timer = setTimeout(() => {
      axios.post("http://127.0.0.1:5050/archive-video", {
        userId: cookies.userid,
        video_id: video.video_id,
        title: video.title,
        url: video.url,
      });
    }, 4000);

    archiveTimers.current[video.video_id] = timer;

    toast(
      ({ closeToast }) => (
        <div className="d-flex justify-content-between align-items-center">
          <span>Video archived</span>
          <button
            className="btn btn-sm btn-outline-danger ms-3"
            onClick={() => {
              clearTimeout(archiveTimers.current[video.video_id]);
              delete archiveTimers.current[video.video_id];
              closeToast();
            }}
          >
            Undo
          </button>
        </div>
      ),
      {
        autoClose: 1000,
      },
    );
  }

  function handleSignout() {
    removeCookie("userid");
    navigate("/");
  }

  /* ---------------- UI ---------------- */

  return (
    <div className="container mt-3">
      {/* NAVBAR */}
      <nav className="d-flex justify-content-between align-items-center border-bottom pb-2 mb-4">
        <div className="d-flex align-items-center gap-3">
          <div
            className="rounded-circle bg-primary text-white d-flex align-items-center justify-content-center"
            style={{ width: "42px", height: "42px" }}
          >
            <i className="bi bi-person-fill fs-4"></i>
          </div>

          <div>
            <h6 className="mb-0 fw-semibold">Welcome, {cookies.userid}</h6>
            <small className="text-muted">User Dashboard</small>
          </div>
        </div>
        <input
          type="search"
          className="form-control"
          placeholder="Search videos..."
          value={searchText}
          onChange={(e) => setSearchText(e.target.value)}
          style={{ width: "250px" }}
        />

        <div className="d-flex align-items-center gap-3">
          <button
            className="btn btn-light position-relative"
            title="Archived Videos"
            onClick={() => navigate("/archive")}
          >
            <i className="bi bi-archive btn btn-primary"></i>
            {archivedCount > 0 && (
              <span className="badge bg-danger position-absolute top-0 start-100 translate-middle">
                {archivedCount}
              </span>
            )}
          </button>

          <button
            className="btn btn-warning"
            title="Sign Out"
            onClick={handleSignout}
          >
            <i className="bi bi-box-arrow-right"></i>
          </button>
        </div>
      </nav>

      <div className="row">
        {/* CATEGORY SIDEBAR */}
        <aside className="col-3">
          <div className="card shadow-sm">
            <div className="card-header fw-semibold">Categories</div>

            <ul className="list-group list-group-flush">
              <li
                className={`list-group-item ${
                  selectedCategory === null ? "active" : ""
                }`}
                onClick={() => setSelectedCategory(null)}
                style={{ cursor: "pointer" }}
              >
                <i className="bi bi-collection me-2"></i>
                All Videos
              </li>

              {categories.map((cat) => (
                <li
                  key={cat.category_id}
                  className={`list-group-item ${
                    selectedCategory === cat.category_id ? "active" : ""
                  }`}
                  onClick={() => setSelectedCategory(cat.category_id)}
                  style={{ cursor: "pointer" }}
                >
                  <i className="bi bi-folder2-open me-2"></i>
                  {cat.category_name}
                </li>
              ))}
            </ul>
          </div>
        </aside>

        {/* VIDEOS */}
        <section className="col-9 d-flex flex-wrap">
          {filteredVideos.map((video) => (
            <div
              key={video.video_id}
              className="card m-2 shadow-sm"
              style={{ width: 270 }}
            >
              <div
                onClick={() => handleVideoClick(video)}
                style={{ cursor: "pointer" }}
              >
                <iframe
                  src={
                    playingVideo === video.video_id
                      ? `${video.url}?autoplay=1`
                      : video.url
                  }
                  width="100%"
                  height="160"
                  allow="autoplay"
                  style={{
                    pointerEvents:
                      playingVideo === video.video_id ? "auto" : "none",
                    borderRadius: "6px 6px 0 0",
                  }}
                />
              </div>

              <div className="card-body py-2">
                <h6 className="mb-1 text-truncate">{video.title}</h6>
                <small className="text-muted d-block text-truncate">
                  {video.description}
                </small>
              </div>

              <div className="card-footer bg-white border-top-0 d-flex justify-content-between align-items-center">
                <div className="d-flex align-items-center gap-2">
                  <button
                    className="btn btn-sm btn-outline-success"
                    title="Like"
                    onClick={() => handleLike(video.video_id)}
                  >
                    <i className="bi bi-hand-thumbs-up"></i>
                  </button>

                  <button
                    className="btn btn-sm btn-outline-danger"
                    title="Dislike"
                    onClick={() => handleDislike(video.video_id)}
                  >
                    <i className="bi bi-hand-thumbs-down"></i>
                  </button>

                  <small className="text-muted">{video.likes}</small>
                </div>

                <small className="text-muted">
                  <i className="bi bi-eye"></i> {video.views}
                </small>

                <button
                  className="btn btn-sm btn-outline-primary"
                  title="Archive"
                  onClick={() => handleArchive(video)}
                >
                  <i className="bi bi-bookmark"></i>
                </button>
              </div>
            </div>
          ))}
        </section>
      </div>
    </div>
  );
}
