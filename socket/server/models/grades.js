module.exports = (sequelize, Datatypes) => {
  const grades = sequelize.define("grades", {
    name: { type: Datatypes.STRING, allowNull: false },
  });
  grades.associate = (models) => {
    grades.hasMany(models.subjects, { onDelete: "cascade" });
    grades.hasMany(models.userprofile, { onDelete: "cascade" });
  };
  
    
  
  return grades;
};
