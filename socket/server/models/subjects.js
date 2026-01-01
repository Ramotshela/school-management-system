module.exports = (sequelize, Datatypes) => {
  const subjects = sequelize.define("subjects", {
    name: {
      type: Datatypes.STRING,
      allowNull: false,
    },
    grade: {
      type: Datatypes.STRING,
      allowNull: false,
    },
  });
  subjects.associate=(models)=>{
    subjects.hasMany(models.variation,
      {onDelete:"cascade"}
    )
    
     subjects.hasMany(models.userprofile, { onDelete: "cascade" });

  }
  return subjects;
};
