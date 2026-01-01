import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";

function Grade() {
  const { Id } = useParams();
  const [gradesById, setGradesById] = useState({});
  const [subjects, setSubjects] = useState("");
  const [allSubjects, setAllSubjects] = useState([]);
  const navigate = useNavigate();

  useEffect(()=>{
    fetchSubjectId()
  },[])
   const fetchSubjectId=async()=> await axios.get(`http://localhost:5000/classes/gradeById/${Id}`).then((res) => {
    console.log(allSubjects)
    setAllSubjects(res.data.allSubjectsUnderGrades);
    setGradesById(res.data.grade);
  });

  async function addSubject() {
    // Add a new subject
    await axios
      .post("http://localhost:5000/subjects/newSubject", {
        name: subjects,
        gradeId: gradesById.id,
        grade: gradesById.name,
      })
      .then((res) => {
        if (res.data.err) {
          console.log(res.data.err);
        } else {
          console.log(res.data);
          setSubjects("");
          // Refresh the subject list
          axios
            .get(
              `http://localhost:5000/subjects/subjects?gradeId=${gradesById.id}`
            )
            .then((res) => setAllSubjects(res.data));
        }
      });
  }

  return (
    <>
      <div>
        <input
          type="text"
          placeholder="Add subject"
          value={subjects}
          onChange={(e) => setSubjects(e.target.value)}
        />
        <button type="submit" onClick={addSubject}>
          Submit
        </button>
      </div>

      <div>
        {allSubjects.map((subject, key) => 
          { return <ul key={key}>
            <li onClick={() => navigate(`/subject/${subject.id}`)}>
              {subject.name}
            </li>
          </ul>}
        )}
      </div>
    </>
  );
}

export default Grade;
