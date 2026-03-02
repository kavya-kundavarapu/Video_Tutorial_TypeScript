import { Link } from "react-router-dom";

export function UserLoginError() {
  return (
    <>
      <div>
        <h2>user doesn't Exist</h2>
        <Link to="/user-login">Try Again</Link>
      </div>
    </>
  );
}
