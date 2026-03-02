import { Link, useNavigate } from "react-router-dom";
import { useFormik } from "formik";
import { useCookies } from "react-cookie";
import axios from "axios";
import { Modal } from "bootstrap";

export function UserLogin() {
  const [, setCookie] = useCookies(["userid"]);
  const navigate = useNavigate();

  const formik = useFormik({
    initialValues: {
      userId: "",
      password: "",
    },
    onSubmit: (user) => {
      axios.get("http://127.0.0.1:5050/get-users").then((response) => {
        const result = response.data.find(
          (item: any) => item.userId === user.userId,
        );

        if (result && result.password === user.password) {
          setCookie("userid", user.userId);

          const modalEl = document.getElementById("userLoginModal");
          Modal.getInstance(modalEl!)?.hide();

          document.body.classList.remove("modal-open");
          document.querySelector(".modal-backdrop")?.remove();

          navigate("/user-dashboard");
        } else {
          alert("Invalid UserId or Password");
        }
      });
    },
  });

  return (
    <div className="modal fade" id="userLoginModal" tabIndex={-1}>
      <div className="modal-dialog modal-dialog-centered">
        <div className="modal-content">
          <div className="modal-header">
            <h5>User Login</h5>
            <button className="btn-close" data-bs-dismiss="modal"></button>
          </div>

          <div className="modal-body">
            <form onSubmit={formik.handleSubmit}>
              <input
                className="form-control mb-2"
                placeholder="User ID"
                name="userId"
                onChange={formik.handleChange}
              />
              <input
                type="password"
                className="form-control mb-3"
                placeholder="Password"
                name="password"
                onChange={formik.handleChange}
              />

              <button className="btn btn-primary w-100">Login</button>
            </form>

            <div className="mt-3 text-center">
              <Link to="/user-register">New user? Register here</Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
