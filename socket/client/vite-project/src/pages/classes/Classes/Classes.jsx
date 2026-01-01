import React, { useState } from "react";
import axios from "axios";
import { useEffect } from "react";
import SubNav from '../Sub-Nav/subNav'
import { Link, BrowserRouter, Routes, Route } from "react-router-dom";
import "../classes/classes.css";
import ManageClasses from "./ManageClasses";


function Classes() {
  const [getClasses, setGetClasses] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:5000/classes/grades").then((res) => {
      setGetClasses(res);
      console.log(res);
    });
  }, []);

  return (
    <>
      <div>
        
        <div className="mainClass">
          <SubNav/>
          <ManageClasses/>
          {/* <div>
        {
          getClasses.map((grade)=>{
            <ol>
              <li>{grade}</li>
              
            </ol>
          })
        }
      </div> */}
        </div>
      </div>
    </>
  );
}

export default Classes;
