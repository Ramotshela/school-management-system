const {verify}=require('jsonwebtoken')

const verifyToken=(req,res,next)=>{
    const generateAccessToken=req.header('generateAccessToken')

    if(!generateAccessToken) return res.json({ error: "User not logged in!" });
    try {
        const checkingToken=verify(generateAccessToken,'secretkey')
        req.user=checkingToken
    if(checkingToken){
        return next()
    }
    } catch (error) {
        return res.json(error)
    }
    
}
module.exports={verifyToken}