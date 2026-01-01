import React,{useState}
from "react";
import { useParams } from "react-router-dom";
import axios from "axios";

function Variation() {
  const { id } = useParams();

  return (
    <div>
      <div className="create-student-container">
        <input type="text" placeholder="name" />
        <button type="button">Enter</button>
      </div>
    </div>
  );
}

export default Variation;
