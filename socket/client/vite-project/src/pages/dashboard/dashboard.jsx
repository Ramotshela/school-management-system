import React from "react";
import axios from "axios";
import "../dashboard/dashboard.css";

function dashboard() {
  return (
    <div className="dashboard">
      <div className="grade-block">
        <label htmlFor="" className="grade">
          grade 8
        </label>
        <label htmlFor="" className="subject">
          Mathematics
        </label>
        
      </div>
    </div>
  );
}

export default dashboard;
