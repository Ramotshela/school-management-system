import React from "react";
import { Link } from "react-router-dom";

function SubNav() {
  return (
    <div>
      <div className="all-links">
        <Link to='/registerGrade' className="link">Register Grade</Link>
        <Link to="/addGrade" className="link">
          Add Grade
        </Link>
        <Link to='/manageclasses' className="link">Manage Your Classes</Link>
        <Link></Link>
      </div>
    </div>
  );
}

export default SubNav;
