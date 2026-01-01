import { useState } from "react";
import "./Login.css";
import Axios from "axios";
import { useNavigate } from "react-router-dom";

function Login() {
  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("");
  const [error,setError] = useState('')
  async function submit() {
    if (username.includes("admin")) {
      setRole("admin");
    } else if (username.includes("teacher")) {
      setRole("teacher");
    } else {
      setRole("student");
    }
    await Axios.post("http://localhost:5000/register/login", {
      name: username,
      password: password,
      role: role,
    }).then((res) => {
      
      if (res.data == "Invalid") {
          setError('Invalid Username or Password')
      } else {
        sessionStorage.setItem("generateAccessToken", res.data);
        navigate("/dashboard");
      }
    });
  }
  return     (
<>
      <div className="login">
        
        <p>{error}</p>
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
        <button onClick={submit}>Login</button>
        <a href="/register">
          <i>
            {" "}
            <u>Don't have an account?</u>{" "}
          </i>
        </a>
      </div>
    </>
  );
}

export default Login;
