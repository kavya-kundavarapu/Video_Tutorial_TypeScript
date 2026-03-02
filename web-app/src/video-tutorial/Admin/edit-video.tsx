import { useEffect, useState } from "react";
import type { CategoryContract } from "../contracts/CategoryContract";
import type { VideoContract } from "../contracts/videoCategory";
import { Link, useNavigate, useParams } from "react-router-dom";
import { useFormik } from "formik";
import axios from "axios";

export function EditVideo() {
  const [categories, setCategories] = useState<[CategoryContract]>();
  const params = useParams();

  const [videos, setVideos] = useState<VideoContract[]>([
    {
      video_id: 0,
      title: "",
      description: "",
      likes: 0,
      views: 0,
      comments: "",
      url: "",
      category_id: 0,
    },
  ]);
  const navigate = useNavigate();
  const formik = useFormik({
    initialValues: {
      video_id: videos[0].video_id,
      title: videos[0].title,
      description: videos[0].description,
      comments: videos[0].comments,
      likes: videos[0].likes,
      views: videos[0].views,
      url: videos[0].url,
      category_id: videos[0].category_id,
    },
    onSubmit: (video) => {
      axios
        .put(`http://127.0.0.1:5050/edit-video/${params.id}`, video)
        .then(() => {
          console.log("video modified");
        });
      alert("video modified succesfully");
      navigate("/admin-dashboard");
    },
    enableReinitialize: true,
  });
  function LoadCategories() {
    axios.get(`http://127.0.0.1:5050/get-categories`).then((response) => {
      response.data.unshift({
        category_id: -1,
        category_name: "select category",
      });
      setCategories(response.data);
    });
  }
  function LoadVideos() {
    axios
      .get(`http://127.0.0.1:5050/get-video/${params.id}`)
      .then((response) => {
        setVideos(response.data);
      });
  }
  useEffect(() => {
    LoadCategories();
    LoadVideos();
  }, []);

  return (
    <div className="container mt-4">
      {/* HEADER */}
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h3>Edit Video</h3>
        <button
          className="btn btn-outline-secondary btn-sm"
          onClick={() => navigate("/admin-dashboard")}
        >
          ← Back
        </button>
      </div>

      <div className="row">
        {/* FORM CARD */}
        <div className="col-md-7">
          <div className="card shadow-sm">
            <div className="card-body">
              <form onSubmit={formik.handleSubmit}>
                <div className="mb-3">
                  <label className="form-label">Title</label>
                  <input
                    type="text"
                    className="form-control"
                    name="title"
                    value={formik.values.title}
                    onChange={formik.handleChange}
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label">Description</label>
                  <textarea
                    className="form-control"
                    rows={3}
                    name="description"
                    value={formik.values.description}
                    onChange={formik.handleChange}
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label">Video URL</label>
                  <input
                    type="text"
                    className="form-control"
                    name="url"
                    value={formik.values.url}
                    onChange={formik.handleChange}
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label">Category</label>
                  <select
                    className="form-select"
                    name="category_id"
                    value={formik.values.category_id}
                    onChange={formik.handleChange}
                  >
                    {categories?.map((cat) => (
                      <option key={cat.category_id} value={cat.category_id}>
                        {cat.category_name}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="row mb-3">
                  <div className="col">
                    <label className="form-label">Likes</label>
                    <input
                      type="number"
                      className="form-control"
                      name="likes"
                      value={formik.values.likes}
                      onChange={formik.handleChange}
                    />
                  </div>
                  <div className="col">
                    <label className="form-label">Views</label>
                    <input
                      type="number"
                      className="form-control"
                      name="views"
                      value={formik.values.views}
                      onChange={formik.handleChange}
                    />
                  </div>
                </div>

                <div className="d-flex justify-content-end gap-2">
                  <button
                    type="button"
                    className="btn btn-outline-danger"
                    onClick={() => navigate("/admin-dashboard")}
                  >
                    Cancel
                  </button>
                  <button type="submit" className="btn btn-success">
                    Update Video
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>

        {/* PREVIEW CARD */}
        <div className="col-md-5">
          <div className="card shadow-sm">
            <div className="card-body">
              <h6 className="mb-2">Video Preview</h6>
              <iframe
                src={formik.values.url}
                width="100%"
                height="220"
                className="rounded"
              ></iframe>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
