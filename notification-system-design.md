--------------------------------Stage 1---------------------------------


Base URL:

http://localhost:5000/api

Common Headers:

Content-Type: application/json  
Authorization: Bearer <JWT_TOKEN>

Notification Fields:

id  
type  
message  
timestamp  

Example:

{  
  "id": "b283218f-ea5a-4b7c-93a9-1f2f240d64b0",  
  "type": "Placement",  
  "message": "Amazon Hiring Drive",  
  "timestamp": "2026-04-22T17:51:18"  
}

REST APIs:

GET /notifications returns all notifications.  
GET /notifications/priority returns only placement notifications.  
POST /notifications creates a new notification.  
PATCH /notifications/{id}/read marks a notification as read.  
DELETE /notifications/{id} deletes a notification.

Error Response:

{  
  "success": false,  
  "message": "Notification Not Found"  
}

--------------------------------Stage 2---------------------------------

I chose MySQL to store notification data because it is reliable and good for relational data. I created two tables: Students and Notifications. The studentId acts as a foreign key to connect notifications with students.

Students Table

Column   Type  
studentId   INT  
studentName   VARCHAR(100)  
email   VARCHAR(100)  
createdAt   TIMESTAMP  

Notifications Table

Column   Type  
id   VARCHAR(50)  
studentId   INT  
type   ENUM  
message   TEXT  
isRead   BOOLEAN  
createdAt   TIMESTAMP  

SQL Queries:

CREATE TABLE Students (...);  
CREATE TABLE Notifications (...);  

Main Queries:

SELECT * FROM Notifications WHERE studentId = ?;  
SELECT * FROM Notifications  
WHERE studentId = ?  
AND type='Placement';  
INSERT INTO Notifications (...);  
UPDATE Notifications  
SET isRead=TRUE  
WHERE id=?;  
DELETE FROM Notifications  
WHERE id=?;  

To improve performance, I would use indexing and pagination.

GET /notifications?page=1&limit=10

--------------------------------Stage 3---------------------------------

As the database grows, queries become slower because millions of notifications need to be searched.

Optimized Query:

SELECT *  
FROM Notifications  
WHERE studentId = 1042  
AND isRead = FALSE  
ORDER BY createdAt ASC;  

Composite Index:

CREATE INDEX idx_notification  
ON Notifications(studentId, isRead, createdAt);  

This index improves search performance from approximately O(n) to O(log n). Creating indexes on every column is not recommended because they increase storage use and slow down insert, update, and delete operations.

SQL to find students who received placement notifications in the last 7 days:

SELECT DISTINCT studentId  
FROM Notifications  
WHERE type='Placement'  
AND createdAt >= NOW() - INTERVAL 7 DAY;  

--------------------------------Stage 4---------------------------------

To improve performance as the application grows, I would use:

Pagination to load only a small number of notifications.  
GET /notifications?page=1&limit=10