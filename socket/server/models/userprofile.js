module.exports=(sequelize,DataTypes)=>{
    const userprofile=sequelize.define('userprofile',{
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
    
    return userprofile;
}