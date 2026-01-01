import { useState } from "react";
import "./Login.css";
import { useNavigate } from "react-router-dom";
import Axios from "axios";

function register() {
  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("");
  async function submit() {
    if (username.includes("admin")) {
      setRole("admin");
    } else if (username.includes("teacher")) {
      setRole("teacher");
    } else {
      setRole("student");
    }
    await Axios.post("http://localhost:5000/register/register", {
      name: username,
      password: password,
      role: role,
    }).then((res) => {
      console.log(res);
      navigate("/dashboard");
    });
  }
  return (
    <>
      <div className="login">
        <input
          placeholder="username"
          value={username}
          onChange={(event) => setUsername(event.target.value)}
        />
        <input
          placeholder="password"
          type="password"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
        />
        <button onClick={submit}>Register</button>
        <a href="/">
          <i>
            {" "}
            <u>Already have an account?</u>{" "}
          </i>
        </a>
      </div>
    </>
  );
}

export default register;
