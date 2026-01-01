module.exports = (sequelize, Datatypes) => {
  const attendance = sequelize.define("attendance", {
    name: {
      type: Datatypes.STRING,
      allowNull: false,
    },
    subject: {
      type: Datatypes.STRING,
      allowNull: false,
    },
    grade: {
      type: Datatypes.STRING,
      allowNull: false,
    },
    variation: {
      type: Datatypes.STRING,
      allowNull: false,
    },
  });
  // attendance.associate=(models)=>{
  //   attendance.hasMany(models.student,{
  //     onDelete:"cascade"
  //   })
  // }
  return attendance;
};
