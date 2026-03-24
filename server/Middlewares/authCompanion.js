import jwt from  'jsonwebtoken'


//companion authentication middleware
const authCompanion = async (req, res, next) =>{
    try{
        
        const { ctoken } = req.headers;
        if (!ctoken) {
            return res.json({ success: false, message: 'Not Authorized Login Again' });
        }
        const token_decode = jwt.verify(ctoken, process.env.JWT_SECRET);
        req.compId = token_decode.id;
        next();
        
    }
    catch (error){
        console.log(error)
        res.json({success:false, message:error.message})
    }
}

export default authCompanion