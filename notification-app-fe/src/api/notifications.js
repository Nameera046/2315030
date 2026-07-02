const BASE_URL="http://localhost:5000";

export async function getNotifications(){
    try{
        const response=await fetch(`${BASE_URL}/notifications`);

        if(!response.ok){
            throw new Error("Failed to fetch notifications");
        }

        const data=await response.json();
        return data.notifications;
    }catch(error){
        console.log("Error:",error.message);
        return [];
    }
}

export async function createNotification(notification){
    try{
        const response=await fetch(`${BASE_URL}/notifications`,{
            method:"POST",
            headers:{
                "Content-Type":"application/json"
            },
            body:JSON.stringify(notification)
        });

        return await response.json();
    }catch(error){
        console.log(error.message);
    }
}

export async function deleteNotification(id){
    try{
        const response=await fetch(`${BASE_URL}/notifications/${id}`,{
            method:"DELETE"
        });

        return await response.json();
    }catch(error){
        console.log(error.message);
    }
}

export async function markAsRead(id){
    try{
        const response=await fetch(`${BASE_URL}/notifications/${id}/read`,{
            method:"PATCH"
        });

        return await response.json();
    }catch(error){
        console.log(error.message);
    }
}