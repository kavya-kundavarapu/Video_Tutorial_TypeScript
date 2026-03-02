import { useEffect, useState } from "react";
import { useCookies } from "react-cookie";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import type { VideoContract } from "../contracts/videoCategory";

export function AdminDashboard() {
  const [cookies, , removeCookie] = useCookies(["admin_id"]);
  const [videos, setVideos] = useState<VideoContract[]>([]);
  const navigate = useNavigate();

  useEffect(() => {
    axios.get(`http://127.0.0.1:5050/get-videos`).then((res) => {
      setVideos(res.data);
    });
  }, []);

  function handleSignout() {
    removeCookie("admin_id");
    navigate("/");
  }

  return (
    <div className="container mt-4">
      {/* HEADER */}
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h3 className="mb-0">Admin Dashboard</h3>
        <button
          className="btn btn-outline-danger btn-sm"
          onClick={handleSignout}
        >
          Logout
        </button>
      </div>

      {/* ADD VIDEO */}
      <div className="mb-3">
        <Link to="/add-video" className="btn btn-primary">
          <i className="bi bi-camera-video me-1"></i> Add New Video
        </Link>
      </div>

      {/* TABLE */}
      <div className="card shadow-sm">
        <div className="card-body">
          <table className="table table-hover align-middle">
            <thead className="table-light">
              <tr>
                <th>Title</th>
                <th>Preview</th>
                <th className="text-center">Actions</th>
              </tr>
            </thead>
            <tbody>
              {videos?.map((video) => (
                <tr key={video.video_id}>
                  <td>{video.title}</td>
                  <td>
                    <iframe
                      src={video.url}
                      width={200}
                      height={100}
                      className="rounded"
                    ></iframe>
                  </td>
                  <td className="text-center">
                    <Link
                      to={`/edit-video/${video.video_id}`}
                      className="btn btn-sm btn-warning me-2"
                    >
                      <i className="bi bi-pencil-fill"></i>
                    </Link>
                    <Link
                      to={`/delete-video/${video.video_id}`}
                      className="btn btn-sm btn-danger"
                    >
                      <i className="bi bi-trash-fill"></i>
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
