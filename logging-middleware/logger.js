require("dotenv").config();
async function Log(stack,level,packageName,message)
{
    if(!stack||!level||!packageName||!message)
    {
        throw new ("All log fields are required");
        // return res.status(401).JSON({"message":"The the log field needed to be fetched",error:error.message});
    }
    try
    {
        const response=await fetch(process.env.LOG_API,{
            method:"POST",
            headers:{
                "content-type":"application/json",
                "Authorization":`Bearer ${process.env.ACCESS_TOKEN}`
            },
            body:JSON.stringify({
                stack,
                level,
                package:packageName,
                message
            })
        });
        if(!response.ok)
        {
            throw new Error(`Logging API Error: ${response.status}`);
        }
        const data=await response.json();
        console.log("Log Success : ",data);
        return data;
    }
    catch(error)
    {
        console.log("Log Failed : ",error.message);
        return null;
    }
}
module.exports={Log};