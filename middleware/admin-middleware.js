

const isAdmin = (req, res, next)=>{
    if(req.userInfo.role !== 'admin'){
        res.status(403).json({
            success: false,
            message: "access denied, This is admin right"
        })
    }
    next()
}

module.exports = isAdmin