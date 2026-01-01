module.exports=(sequelize,DataTypes)=>{
    const user=sequelize.define('user',{
        name:{
            type:DataTypes.STRING,
            allowNull:false
        },
        password:{
            type:DataTypes.STRING,
            allowNull:false
        },
        role:{
            type:DataTypes.STRING,
            allowNull:false
        }
    })
    user.associate = (models) => {
        user.hasMany(models.userprofile, { onDelete: "cascade" });
      };
    return user
}