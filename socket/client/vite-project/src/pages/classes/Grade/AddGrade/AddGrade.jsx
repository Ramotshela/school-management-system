import React, { useEffect, useState } from "react";
import "../../Classes/Classes.css";
import SubNav from "../../Sub-Nav/subNav"
import axios from "axios";
import { useNavigate } from "react-router-dom";

function AddGrade() {
  const [grade, setGrade] = useState("");
  const [confirm, setRes] = useState("");
  const [grades, setGrades] = useState([]);
  let navigate = useNavigate();

  useEffect(() => {
    displayData();
  }, []);
  async function displayData() {
    await axios.get("http://localhost:5000/classes/grades").then((res) => {
      setGrades(res.data);
      console.log(grades);
    });
  }
  async function submit() {
    await axios
      .post("http://localhost:5000/classes/newGrade", { name: grade })
      .then((res) => {
        console.log(res);
        setRes(res.data);
      });
  }
  async function getGrade(id) {
    await axios.get(`http://localhost:5000/classes/gradeById/${id}`).then((res) => {
      console.log(res.data)
        navigate(`/grade/${res.data.grade.id}`);
      
    });
  }
  return (
    <div>
      <SubNav />
      <div className="inputClass">
        <h1>Add Grade</h1>
        <input
          type="text"
          value={grade}
          onChange={(e) => {
            setGrade(e.target.value);
          }}
        />
        <p>{confirm}</p>
        <button onClick={submit} type="button">
          submit
        </button>
      </div>
      <div className="get-grade">
        {grades.map((grade, key) => {
          return (
            <div >
              <ul key={key}>
                {" "}
                <li  onClick={() => getGrade(grade.id)}>{grade.name}</li>{" "}
              </ul>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default AddGrade;
