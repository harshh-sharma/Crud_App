const isAuthorized = async (req, res, next) => {
    try {
        const {role} = req.user;
        if(!role){
            return res.status(400).json({
                success:false,
                message:"soomthing went wrong"
            })
        }

        if(role == "admin"){
            next();
        }

        return res.status(400).json({
            success:false,
            message:"you are not authorized to access this route"
        })
    } catch (error) {
        return res.status(500).json({
            success:false,
            message:error.message
        })
    }
}

export default isAuthorized;