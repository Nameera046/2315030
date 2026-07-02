require("dotenv").config();

async function Log(stack,level,packageName,message){
    if(!stack||!level||!packageName||!message){
        throw new Error("All log fields are required");
    }

    try{
        console.log("LOG_API:",process.env.LOG_API);

        const response=await fetch(process.env.LOG_API,{
            method:"POST",
            headers:{
                "Content-Type":"application/json",
                "Authorization":`Bearer ${process.env.ACCESS_TOKEN}`
            },
            body:JSON.stringify({
                stack,
                level,
                package:packageName,
                message
            })
        });

        if(!response.ok){
            const errorResponse=await response.text();

            console.log("Status:",response.status);
            console.log("Response:",errorResponse);

            throw new Error(`Logging API Error: ${response.status}`);
        }

        const data=await response.json();

        console.log("Log Success:",data);

        return data;
    }catch(error){
        console.log("Log Failed:",error.message);
        return null;
    }
}

module.exports={Log};