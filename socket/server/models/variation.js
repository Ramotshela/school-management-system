module.exports = (sequelize, Datatypes) => {
  const variation = sequelize.define("variation", {
    name: {
      type: Datatypes.STRING,
      allowNull: false,
    },
  });
  variation.associate = (models) => {
    variation.hasMany(models.classList, {
      onDelete: "cascade",
    });

    variation.hasMany(models.userprofile, { onDelete: "cascade" });
  };
  return variation;
};
