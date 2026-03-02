import axios from "axios";
import { useFormik } from "formik";
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

export function UserRegistration() {
  const [userMsg, setUserMsg] = useState("");
  const [userColor, setUserColor] = useState("");
  const [passwordStrength, setPasswordStrength] = useState("");
  const navigate = useNavigate();

  // ✅ Fix modal backdrop issue if navigated from modal
  useEffect(() => {
    const backdrop = document.querySelector(".modal-backdrop");
    if (backdrop) backdrop.remove();

    document.body.classList.remove("modal-open");
    document.body.style.removeProperty("padding-right");
  }, []);

  const formik = useFormik({
    initialValues: {
      userId: "",
      userName: "",
      password: "",
      mobile: "",
      email: "",
    },

    validate: (values) => {
      const errors: any = {};

      if (!values.userId) errors.userId = "User ID is required";
      if (!values.userName) errors.userName = "User Name is required";
      if (!values.email) errors.email = "Email is required";
      if (!values.password) errors.password = "Password is required";
      if (!values.mobile) errors.mobile = "Mobile number is required";

      return errors;
    },

    onSubmit: (user) => {
      axios
        .post("http://127.0.0.1:5050/register-user", user)
        .then((res) => {
          if (res.data.success) {
            alert("Registered successfully!");
            navigate("/"); // back to Home
          } else {
            alert(res.data.message); // duplicate User ID
          }
        })
        .catch(() => {
          alert("Registration failed!");
        });
    },
  });

  // ✅ Check User ID availability
  function VerifyUser(e: any) {
    const enteredId = e.target.value;

    if (!enteredId) {
      setUserMsg("");
      return;
    }

    axios.get("http://127.0.0.1:5050/get-users").then((res) => {
      const exists = res.data.some((u: any) => u.userId === enteredId);
      setUserMsg(exists ? "User ID already taken" : "User ID available");
      setUserColor(exists ? "text-danger" : "text-success");
    });
  }

  // ✅ Password Strength Indicator
  function CheckPasswordStrength(e: any) {
    const pwd = e.target.value;
    formik.handleChange(e);

    if (!pwd) setPasswordStrength("");
    else if (pwd.length < 6) setPasswordStrength("Weak");
    else if (pwd.match(/^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{6,}$/))
      setPasswordStrength("Medium");
    else if (
      pwd.match(
        /^(?=.*[A-Za-z])(?=.*\d)(?=.*[@$!%*#?&])[A-Za-z\d@$!%*#?&]{6,}$/,
      )
    )
      setPasswordStrength("Strong");
    else setPasswordStrength("Weak");
  }

  // ✅ Disable Register button if form invalid or User ID taken
  const isButtonDisabled =
    !formik.isValid || !formik.dirty || userMsg === "User ID already taken";

  return (
    <div className="container vh-100 d-flex justify-content-center align-items-center">
      <div className="card p-4 shadow" style={{ width: "420px" }}>
        <h4 className="text-center mb-3">User Registration</h4>

        <form onSubmit={formik.handleSubmit}>
          {/* USER ID */}
          <input
            className="form-control mb-1"
            placeholder="User ID"
            name="userId"
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            onKeyUp={VerifyUser}
          />
          {formik.touched.userId && formik.errors.userId && (
            <div className="text-danger small">{formik.errors.userId}</div>
          )}
          <div className={userColor}>{userMsg}</div>

          {/* USER NAME */}
          <input
            className="form-control mb-1 mt-2"
            placeholder="User Name"
            name="userName"
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
          />
          {formik.touched.userName && formik.errors.userName && (
            <div className="text-danger small">{formik.errors.userName}</div>
          )}

          {/* EMAIL */}
          <input
            className="form-control mb-1 mt-2"
            placeholder="Email"
            name="email"
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
          />
          {formik.touched.email && formik.errors.email && (
            <div className="text-danger small">{formik.errors.email}</div>
          )}

          {/* PASSWORD */}
          <input
            type="password"
            className="form-control mb-1 mt-2"
            placeholder="Password"
            name="password"
            onChange={CheckPasswordStrength}
            onBlur={formik.handleBlur}
          />
          {formik.touched.password && formik.errors.password && (
            <div className="text-danger small">{formik.errors.password}</div>
          )}
          {passwordStrength && (
            <div
              className={`small ${
                passwordStrength === "Weak"
                  ? "text-danger"
                  : passwordStrength === "Medium"
                    ? "text-warning"
                    : "text-success"
              }`}
            >
              Password Strength: {passwordStrength}
            </div>
          )}

          {/* MOBILE */}
          <input
            className="form-control mb-1 mt-2"
            placeholder="Mobile"
            name="mobile"
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
          />
          {formik.touched.mobile && formik.errors.mobile && (
            <div className="text-danger small">{formik.errors.mobile}</div>
          )}

          {/* SUBMIT */}
          <button
            className="btn btn-primary w-100 mt-3"
            type="submit"
            disabled={isButtonDisabled}
          >
            Register
          </button>
        </form>

        <div className="text-center mt-3">
          <Link to="/">Already have an account? Login</Link>
        </div>
      </div>
    </div>
  );
}
