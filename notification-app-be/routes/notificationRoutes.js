const express=require("express");
const router=express.Router();

const{
    getAllNotifications,
    getPriorityNotifications,
    createNotification,
    markAsRead,
    deleteNotification
}=require("../controllers/notificationController");

router.get("/",getAllNotifications);
router.get("/priority",getPriorityNotifications);
router.post("/",createNotification);
router.patch("/:id/read",markAsRead);
router.delete("/:id",deleteNotification);

module.exports=router;