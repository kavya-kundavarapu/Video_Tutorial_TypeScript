import { useEffect, useState } from "react";
import type { CategoryContract } from "../contracts/CategoryContract";
import { useFormik } from "formik";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";

export function AddVideo() {
  const navigate = useNavigate();
  const [categories, setCategories] = useState<CategoryContract[]>();

  const formik = useFormik({
    initialValues: {
      video_id: 0,
      title: "",
      description: "",
      comments: "",
      likes: "",
      views: "",
      url: "",
      category_id: 0,
    },
    onSubmit: (video) => {
      axios.post(`http://127.0.0.1:5050/add-video`, video).then(() => {
        alert("Video Added Successfully");
        navigate("/admin-dashboard");
      });
    },
  });

  useEffect(() => {
    axios.get(`http://127.0.0.1:5050/get-categories`).then((res) => {
      res.data.unshift({ category_id: -1, category_name: "Select Category" });
      setCategories(res.data);
    });
  }, []);

  return (
    <div className="container mt-4">
      <div className="card shadow">
        <div className="card-header">
          <h4>Add New Video</h4>
        </div>

        <div className="card-body">
          <form onSubmit={formik.handleSubmit} className="row g-3">
            <div className="col-md-6">
              <label className="form-label">Video ID</label>
              <input
                className="form-control"
                name="video_id"
                onChange={formik.handleChange}
              />
            </div>

            <div className="col-md-6">
              <label className="form-label">Title</label>
              <input
                className="form-control"
                name="title"
                onChange={formik.handleChange}
              />
            </div>

            <div className="col-md-12">
              <label className="form-label">Description</label>
              <input
                className="form-control"
                name="description"
                onChange={formik.handleChange}
              />
            </div>

            <div className="col-md-4">
              <label className="form-label">Likes</label>
              <input
                className="form-control"
                name="likes"
                onChange={formik.handleChange}
              />
            </div>

            <div className="col-md-4">
              <label className="form-label">Views</label>
              <input
                className="form-control"
                name="views"
                onChange={formik.handleChange}
              />
            </div>

            <div className="col-md-4">
              <label className="form-label">Comments</label>
              <input
                className="form-control"
                name="comments"
                onChange={formik.handleChange}
              />
            </div>

            <div className="col-md-12">
              <label className="form-label">Video URL</label>
              <input
                className="form-control"
                name="url"
                onChange={formik.handleChange}
              />
            </div>

            <div className="col-md-12">
              <label className="form-label">Category</label>
              <select
                className="form-select"
                name="category_id"
                onChange={formik.handleChange}
              >
                {categories?.map((c) => (
                  <option key={c.category_id} value={c.category_id}>
                    {c.category_name}
                  </option>
                ))}
              </select>
            </div>

            <div className="col-12 text-end">
              <button className="btn btn-success me-2">Add Video</button>
              <Link to="/admin-dashboard" className="btn btn-secondary">
                Cancel
              </Link>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
