import React, { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";

function Subject() {
  const { Id } = useParams();
  const [variation, setVariation] = useState();
  const [Subjects, getSubject] = useState([]);
  let navigate = useNavigate();

  useEffect(() => {
    axios.get(`http://localhost:5000/subjects/subjects/${Id}`).then((res) => {
      console.log(res.data);

      getSubject(res.data);
    });
  }, []);
function toVariation(id){
navigate("")
}
  async function createVariation() {
    console.log(`${variation} and ${Id}`);
    await axios
      .post("http://localhost:5000/variation/newVariation", {
        name: variation,
        subjectId: Id,
      })
      .then((res) => {
        console.log(res.data);
      });
  }
  return (
    <>
      <div>
        <input
          type="text"
          value={variation}
          placeholder="variation..."
          onChange={(e) => {
            setVariation(e.target.value);
          }}
        />
        <button type="submit" onClick={createVariation}>
          Submit
        </button>
      </div>

      <div>
        {Subjects.map((items) => {
          return (
            <ul >
              <li onClick={()=>{navigate(`/variation/${items.id}`)}}
                >{items.name}</li>
            </ul>
          );
        })}
      </div>
    </>
  );
}

export default Subject;
