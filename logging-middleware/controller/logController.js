const { Log } = require("../logger");
async function createLog(req,res){
    try{
        const {stack,level,packageName,message } = req.body;
        const response=await Log(
            stack,
            level,
            packageName,
            message
        );
        res.status(200).json(response);
    }
    catch (error) {
        res.status(500).json({
            success:false,
            message:error.message
        });
    }
}
module.exports={createLog};