import { useEffect, useState } from "react";
import "./App.css";
import Login from "./pages/credentials/Login";
import register from "./pages/credentials/register";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Link,
  useNavigate,
} from "react-router-dom";
import Grade from './pages/classes/Grade/Grade'
import dashboard from "./pages/dashboard/dashboard";
import axios from "axios";
import AddGrade from "./pages/classes/Grade/AddGrade/AddGrade";
import ManageClasses from "./pages/classes/ManageClasses/ManageClasses";
import Subject from "./pages/classes/Grade/Subject/Subject";
import Variation from "./pages/classes/Grade/Variation/Variation";
import Profile from "./pages/profile/profile";
import RegisterGrade from "./pages/classes/Grade/RegisterGrade/RegisterGrade";

function App() {
  //const navigate = useNavigate();
  const [authState, setAuthState] = useState({
    name: "",
    role: "",
    id: 0,
    status: false,
  });

  useEffect(() => {
    try {
      axios
        .get("http://localhost:5000/register/auth", {
          headers: {
            generateAccessToken: sessionStorage.getItem("generateAccessToken"),
          },
        })
        .then((res) => {
          console.log(res.data);
          if (res.data.error) {
            setAuthState({
              name: "",
              role: "",
              id: 0,
              status: false,
            });
          } else {
            setAuthState({
              name: res.data.name,
              role: res.data.role,
              id: res.data.id,
              status: true,
            });
          }
        });
    } catch (error) {
      console.log(error);
    }
  }, []);

  async function Logout() {
    try {
     await axios
        .get("http://localhost:5000/register/auth", {
          headers: {
            generateAccessToken: sessionStorage.removeItem(
              "generateAccessToken"
            ),
          },
        })
        .then(() => {
          setAuthState({
            name: "",
            role: "",
            id: 0,
            status: false,
          });
         // navigate("/");
        });
    } catch (error) {
      console.error({error:"something went wrong"})
    }
  }

  return (
    <>
      <contextState.Provider value={{ setAuthState, authState }}>
        
        <Router>
          
            {authState.status==true ? (
              <div className="nav-bar">
                <a href="/profile">
                <div className="nav-bar-account"  >
                  <div className="account-avatar"></div>
                  <div className="account-name">
                    <p>{authState.name}</p>
                  </div>
                </div></a>
                <div className="nav-bar-link">
                  <Link className="nav-link" to="/dashboard">
                    dashboard
                  </Link>
                  <Link className="nav-link" to="/manageclasses">
                    classes
                  </Link>
                </div>

                <div className="nav-bar-logout-button">
                  <button type="button" onClick={Logout}>
                    Logout
                  </button>
                </div>
              </div>
            ) : (
              <div></div>
            )}
          

          <Routes>
            <Route path="/" Component={Login} />
            <Route path="/register" Component={register} />
            <Route path="*" Component={Error} />
            <Route path="/profile" Component={Profile} />
            <Route path="dashboard" Component={dashboard} />
            <Route path="/addGrade" Component={AddGrade} />
            <Route path="/manageclasses" Component={ManageClasses} />
            <Route path="/grade/:Id" Component={Grade} />
            <Route path="/subject/:Id" Component={Subject} />
            <Route path="/Variation/:Id" Component={Variation} />
            <Route path="/registerGrade" Component={RegisterGrade} />
          </Routes>
        </Router>
      </contextState.Provider>
    </>
  );
}

export default App;
