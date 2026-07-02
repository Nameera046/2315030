const notifications=require("../utils/notificationData");
const {Log}=require("../../logging-middleware/logger");
const getAllNotifications=async(req,res)=>{
    try{
        await Log("backend","info","controller","Fetching all notifications");
        res.status(200).json({
            success:true,
            count:notifications.length,
            notifications
        });
    }catch(error){
        await Log("backend","error","controller",error.message);
        res.status(500).json({
            success:false,
            message:"Internal Server Error"
        });
    }
};
const getPriorityNotifications=async(req,res)=>{
    try{
        await Log("backend","info","controller","Fetching priority notifications");
        const priority=notifications.filter(item=>item.Type==="Placement").slice(0,10);
        res.status(200).json({
            success:true,
            notifications:priority
        });
    }catch(error){
        await Log("backend","error","controller",error.message);
        res.status(500).json({
            success:false,
            message:"Internal Server Error"
        });
    }
};
// Create
const createNotification=async(req,res)=>{
    try{
        const notification=req.body;
        notifications.push(notification);
        await Log("backend","info","controller","New notification created");
        res.status(201).json({
            success:true,
            message:"Notification Created Successfully",
            notification
        });
    }catch(error){
        await Log("backend","error","controller",error.message);
        res.status(500).json({
            success:false,
            message:"Internal Server Error"
        });
    }
};
const markAsRead=async(req,res)=>{
    try{
        const {id}=req.params;
        const notification=notifications.find(item=>item.ID===id);
        if(!notification){
            return res.status(404).json({
                success:false,
                message:"Notification Not Found"
            });
        }
        notification.isRead=true;
        await Log("backend","info","controller",`Notification ${id} marked as read`);
        res.status(200).json({
            success:true,
            message:"Notification Marked As Read"
        });
    }catch(error){
        await Log("backend","error","controller",error.message);
        res.status(500).json({
            success:false,
            message:"Internal Server Error"
        });
    }
};
const deleteNotification=async(req,res)=>{
    try{
        const {id}=req.params;
        const index=notifications.findIndex(item=>item.ID===id);
        if(index===-1){
            return res.status(404).json({
                success:false,
                message:"Notification Not Found"
            });
        }
        notifications.splice(index,1);
        await Log("backend","info","controller",`Notification ${id} deleted`);
        res.status(200).json({
            success:true,
            message:"Notification Deleted Successfully"
        });
    }catch(error){
        await Log("backend","error","controller",error.message);
        res.status(500).json({
            success:false,
            message:"Internal Server Error"
        });
    }
};
module.exports={
    getAllNotifications,
    getPriorityNotifications,
    createNotification,
    markAsRead,
    deleteNotification
};