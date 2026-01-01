import React from "react";
import "../classes/classes.css";
import SubNav from "../Sub-Nav/subNav";

function ManageClasses() {
  return (
    <div>
      <SubNav />
      <div className="div-manage-class">
        <div className="inputClass">
          <h3>Manage Classes</h3>
          <input type="text" />
          <button type="button"> Submit</button>
        </div>
        <div>
          <h1>Your Classes</h1>
          <ul>
            <li></li>
          </ul>
        </div>
      </div>
    </div>
  );
}

export default ManageClasses;
