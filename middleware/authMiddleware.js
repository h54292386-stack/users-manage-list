const jwt = require('jsonwebtoken');

const protect = (req,res,next)=>{
    let token ;

    if(
        req.headers.authorization && req.headers.authorization.startsWith("Bearer")
    ){
        token = req.headers.authorization.split(" ")[1];
    }

    if(!token){
        return res.json({
            success:false,
            message:"Not authorized ,token missing!"
        })
    }

    try{
        const decoded = jwt.verify(token,process.env.JWT_SECRET);
        req.Admin = decoded;
        next();
    }catch(error){
        return res.json({
            success:false,
            message:"Invalid token"
        })
    }
}

module.exports = protect;