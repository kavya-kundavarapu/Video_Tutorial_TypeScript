// import { useEffect } from "react";
// import axios from "axios";
// import { useCookies } from "react-cookie";
// import { useDispatch, useSelector } from "react-redux";

// import { removeFromSaveList, setArchiveList } from "../slicers/video-slicer";
// import type { RootState } from "../store/store";

// export function Archive() {
//   const dispatch = useDispatch();
//   const [cookies] = useCookies(["userid"]);

//   const archivedVideos = useSelector(
//     (state: RootState) => state.videos.archivedVideos,
//   );

//   useEffect(() => {
//     if (!cookies.userid) return;

//     axios
//       .get(`http://127.0.0.1:5050/get-archive/${cookies.userid}`)
//       .then((res) => {
//         dispatch(setArchiveList(res.data));
//       });
//   }, [cookies.userid, dispatch]);

//   if (archivedVideos.length === 0) {
//     return <h3 className="text-center mt-4">No Archived Videos</h3>;
//   }

//   // return (
//   //   <div className="container mt-3">
//   //     <h4>Archived Videos</h4>

//   //     <div className="d-flex flex-wrap">
//   //       {archivedVideos.map((video) => (
//   //         <div
//   //           key={video.video_id}
//   //           className="card m-2"
//   //           style={{ width: "260px" }}
//   //         >
//   //           <iframe
//   //             src={video.url}
//   //             width="100%"
//   //             height="180"
//   //             title={video.title}
//   //             allow="autoplay"
//   //           />

//   //           <div className="card-body">
//   //             <h6>{video.title}</h6>

//   //             <button
//   //               className="btn btn-danger btn-sm"
//   //               onClick={() => {
//   //                 axios
//   //                   .delete(
//   //                     `http://127.0.0.1:5050/remove-archive/${cookies.userid}/${video.video_id}`,
//   //                   )
//   //                   .then(() => {
//   //                     dispatch(removeFromSaveList(video.video_id));
//   //                   });
//   //               }}
//   //             >
//   //               Remove
//   //             </button>
//   //           </div>
//   //         </div>
//   //       ))}
//   //     </div>
//   //   </div>
//   // );
//   return (
//     <div className="container mt-4">
//       {/* HEADER */}
//       <div className="d-flex justify-content-between align-items-center mb-4">
//         <div className="d-flex align-items-center gap-3">
//           <div
//             className="rounded-circle bg-primary text-white d-flex align-items-center justify-content-center"
//             style={{ width: "44px", height: "44px" }}
//           >
//             <i className="bi bi-archive-fill fs-5"></i>
//           </div>

//           <div>
//             <h5 className="mb-0 fw-semibold">Archived Videos</h5>
//             <small className="text-muted">Videos you saved for later</small>
//           </div>
//         </div>
//       </div>

//       {/* EMPTY STATE */}
//       {archivedVideos.length === 0 ? (
//         <div className="text-center mt-5">
//           <i className="bi bi-inbox fs-1 text-muted"></i>
//           <h5 className="mt-3">No Archived Videos</h5>
//           <p className="text-muted">You haven’t archived any videos yet.</p>
//         </div>
//       ) : (
//         <div className="row">
//           {archivedVideos.map((video) => (
//             <div key={video.video_id} className="col-md-4 col-lg-3">
//               <div className="card shadow-sm mb-4 border-0">
//                 {/* VIDEO */}
//                 <iframe
//                   src={video.url}
//                   width="100%"
//                   height="160"
//                   title={video.title}
//                   allow="autoplay"
//                   style={{
//                     borderRadius: "6px 6px 0 0",
//                   }}
//                 />

//                 {/* BODY */}
//                 <div className="card-body py-2">
//                   <h6 className="mb-1 text-truncate">{video.title}</h6>
//                   <small className="text-muted">Saved video</small>
//                 </div>

//                 {/* FOOTER */}
//                 <div className="card-footer bg-white border-top-0 d-flex justify-content-between align-items-center">
//                   <button
//                     className="btn btn-sm btn-outline-danger"
//                     onClick={() => {
//                       axios
//                         .delete(
//                           `http://127.0.0.1:5050/remove-archive/${cookies.userid}/${video.video_id}`,
//                         )
//                         .then(() => {
//                           dispatch(removeFromSaveList(video.video_id));
//                         });
//                     }}
//                   >
//                     <i className="bi bi-trash me-1"></i>
//                     Remove
//                   </button>

//                   <span className="badge bg-light text-dark">
//                     <i className="bi bi-bookmark-fill me-1"></i>
//                     Archived
//                   </span>
//                 </div>
//               </div>
//             </div>
//           ))}
//         </div>
//       )}
//     </div>
//   );
// }

import { useEffect } from "react";
import axios from "axios";
import { useCookies } from "react-cookie";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

import { removeFromSaveList, setArchiveList } from "../slicers/video-slicer";
import type { RootState } from "../store/store";

export function Archive() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [cookies] = useCookies(["userid"]);

  const archivedVideos = useSelector(
    (state: RootState) => state.videos.archivedVideos,
  );

  /* LOAD ARCHIVED VIDEOS */
  useEffect(() => {
    if (!cookies.userid) return;

    axios
      .get(`http://127.0.0.1:5050/get-archive/${cookies.userid}`)
      .then((res) => {
        dispatch(setArchiveList(res.data));
      });
  }, [cookies.userid, dispatch]);

  /* AUTO REDIRECT WHEN EMPTY */
  useEffect(() => {
    if (archivedVideos.length === 0) {
      navigate("/user-dashboard");
    }
  }, [archivedVideos.length, navigate]);

  return (
    <div className="container mt-4">
      {/* HEADER */}
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div className="d-flex align-items-center gap-3">
          <div
            className="rounded-circle bg-primary text-white d-flex align-items-center justify-content-center"
            style={{ width: "44px", height: "44px" }}
          >
            <i className="bi bi-archive-fill fs-5"></i>
          </div>

          <div>
            <h5 className="mb-0 fw-semibold">Archived Videos</h5>
            <small className="text-muted">Videos you saved for later</small>
          </div>
        </div>

        {/* BACK BUTTON */}
        <button
          className="btn btn-outline-secondary"
          onClick={() => navigate("/user-dashboard")}
        >
          <i className="bi bi-arrow-left me-2"></i>
          Back
        </button>
      </div>

      {/* ARCHIVED VIDEOS */}
      <div className="row">
        {archivedVideos.map((video) => (
          <div key={video.video_id} className="col-md-4 col-lg-3">
            <div className="card shadow-sm mb-4 border-0">
              {/* VIDEO */}
              <iframe
                src={video.url}
                width="100%"
                height="160"
                title={video.title}
                allow="autoplay"
                style={{ borderRadius: "6px 6px 0 0" }}
              />

              {/* BODY */}
              <div className="card-body py-2">
                <h6 className="mb-1 text-truncate">{video.title}</h6>
                <small className="text-muted">Archived video</small>
              </div>

              {/* FOOTER */}
              <div className="card-footer bg-white border-top-0 d-flex justify-content-between align-items-center">
                <button
                  className="btn btn-sm btn-outline-danger"
                  onClick={() => {
                    axios
                      .delete(
                        `http://127.0.0.1:5050/remove-archive/${cookies.userid}/${video.video_id}`,
                      )
                      .then(() => {
                        dispatch(removeFromSaveList(video.video_id));
                      });
                  }}
                >
                  <i className="bi bi-trash me-1"></i>
                  Remove
                </button>

                <span className="badge bg-light text-dark">
                  <i className="bi bi-bookmark-fill me-1"></i>
                  Archived
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
