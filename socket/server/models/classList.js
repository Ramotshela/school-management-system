module.exports = (sequelize, Datatypes) => {
  const classList = sequelize.define("classList", {
    name: {
      type: Datatypes.STRING,
      allowNull: false,
    }, number: {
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
  });
  classList.associate = (models) => {
    classList.hasMany(models.attendance, { onDelete: "cascade" });
  };
  return classList;
};
