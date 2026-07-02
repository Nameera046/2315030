require("dotenv").config();

const express=require("express");
const cors=require("cors");
const notificationRoutes=require("./routes/notificationRoutes");
const notificationMiddleware=require("./utils/notificationMiddleware");
const {Log}=require("../logging-middleware/logger");

const app=express();

const PORT=process.env.PORT;

app.use(cors());
app.use(express.json());
app.use(notificationMiddleware);
app.get("/",async(req,res)=>{
    await Log("backend","info","route","Home route accessed");
    res.status(200).json({
        success:true,
        message:"Notification Backend Running Successfully"
    });
});
app.use("/notifications",notificationRoutes);
app.use((req,res)=>{
    Log("backend","warn","route",`Invalid Route: ${req.originalUrl}`);
    res.status(404).json({
        success:false,
        message:"Route Not Found"
    });
});
c
app.listen(PORT,async()=>{
    console.log(`Server running on port ${PORT}`);
    await Log("backend","info","config",`Backend server started on port ${PORT}`);
});