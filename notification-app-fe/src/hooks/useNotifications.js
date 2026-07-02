import {useEffect,useState} from "react";
import {getNotifications} from "../api/notifications";

function useNotifications(){

    const [notifications,setNotifications]=useState([]);
    const [loading,setLoading]=useState(true);
    const [error,setError]=useState("");

    const fetchNotifications=async()=>{
        try{
            setLoading(true);

            const data=await getNotifications();

            const updated=data.map(notification=>({
                ...notification,
                viewed:false
            }));

            setNotifications(updated);
            setError("");
        }catch(error){
            setError(error.message);
        }finally{
            setLoading(false);
        }
    };

    useEffect(()=>{
        fetchNotifications();
    },[]);

    return{
        notifications,
        setNotifications,
        loading,
        error,
        refreshNotifications:fetchNotifications
    };
}

export default useNotifications;