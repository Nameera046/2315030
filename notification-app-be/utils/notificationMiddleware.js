const { Log } = require("../../logging-middleware/logger");
async function notificationMiddleware(req,res,next) {
    try {
        await Log(
            "backend",
            "info",
            "middleware",
            `${req.method} ${req.originalUrl} request received`
        );
    } catch (error) {
        console.error("Middleware Logging Error:",error.message);
    }
    next();
}
module.exports=notificationMiddleware;