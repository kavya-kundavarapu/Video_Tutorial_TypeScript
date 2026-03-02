import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import axios from "axios";
import type { VideoContract } from "../contracts/videoCategory";

export function DeleteVideo() {
  const [video, setVideo] = useState<VideoContract | null>(null);
  const navigate = useNavigate();
  const params = useParams();

  function loadVideo() {
    axios
      .get(`http://127.0.0.1:5050/get-video/${params.id}`)
      .then((response) => {
        setVideo(response.data[0]); // backend returns array
      });
  }

  function handleDeleteClick() {
    axios.delete(`http://127.0.0.1:5050/delete-video/${params.id}`).then(() => {
      alert("Video deleted successfully");
      navigate("/admin-dashboard");
    });
  }

  useEffect(() => {
    loadVideo();
  }, []);

  if (!video) {
    return <h3>Loading...</h3>;
  }

  return (
    <div className="container mt-5">
      <div className="card shadow-sm text-center">
        <div className="card-body">
          <h4 className="text-danger mb-3">Confirm Delete</h4>

          <p>
            <strong>{video.title}</strong>
          </p>

          <iframe
            src={video.url}
            width={320}
            height={200}
            className="rounded mb-3"
          ></iframe>

          <div>
            <button onClick={handleDeleteClick} className="btn btn-danger me-2">
              Yes, Delete
            </button>
            <Link to="/admin-dashboard" className="btn btn-secondary">
              Cancel
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
