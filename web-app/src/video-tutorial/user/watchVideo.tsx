import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import type { VideoContract } from "../contracts/videoCategory";

export function WatchVideo() {
  const { id } = useParams();
  const [video, setVideo] = useState<VideoContract | null>(null);

  useEffect(() => {
    axios.get(`http://127.0.0.1:5050/get-video/${id}`).then((res) => {
      // your API returns array
      setVideo(res.data[0]);
    });
  }, [id]);

  if (!video) {
    return <h4 className="m-4">Loading video...</h4>;
  }

  return (
    <div className="container mt-4">
      <h3>{video.title}</h3>

      {/* 🎥 ACTUAL VIDEO PLAY */}
      <iframe
        src={`${video.url}?autoplay=1`}
        height="450"
        width="100%"
        title={video.title}
        allow="autoplay"
      ></iframe>

      <div className="mt-3 d-flex justify-content-between">
        <span className="bi bi-eye"> {video.views} views</span>
        <span className="bi bi-hand-thumbs-up"> {video.likes}</span>
      </div>

      <p className="mt-3">{video.description}</p>
    </div>
  );
}
