Base URL
http://localhost:5000/api
Common Request Headers

All API requests use the following headers:

Content-Type: application/json
Authorization: Bearer <JWT_TOKEN>
Notification Structure

Each notification contains the following fields:

id – Unique notification ID.
studentId – ID of the student.
title – Title of the notification.
message – Detailed notification message.
notificationType – Type of notification such as Placement, Result, or Event.
isRead – Shows whether the notification has been read or not.
createdAt – Date and time when the notification was created.

Example:

        {
            "ID": "b283218f-ea5a-4b7c-93a9-1f2f240d64b0",
            "Type": "Placement",
            "Message": "Amazon Hiring Drive",
            "Timestamp": "2026-04-22T17:51:18"
        }
API Endpoints
1. Get All Notifications
This API is used to retrieve all the notifications available for a student.
Method: GET
Endpoint: /notifications
The response contains the total number of notifications along with the complete notification list.

2. Get Priority Notification
This API returns only the important notifications. In this project, placement notifications are considered as priority notifications.
Method: GET
Endpoint: /notifications/priority
The response contains only the priority notifications.

3. Create Notification
This API is used to create a new notification.
Method: POST
Endpoint: /notifications
The request body contains the student ID, title, message, and notification type. If the notification is created successfully, the server returns a success message.

4. Mark Notification as Read
This API updates the notification status from unread to read.
Method: PATCH
Endpoint: /notifications/{id}/read
If the notification exists, it is marked as read and a success message is returned.

5. Delete Notification
This API is used to remove a notification from the system.
Method: DELET
Endpoint: /notifications/{id}
After successful deletion, the server returns a confirmation message.
Error Response
If a notification with the given ID is not found, the server returns the following response:
{
    "success": false,
    "message": "Notification Not Found"
}
