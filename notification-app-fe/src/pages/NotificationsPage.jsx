import {useState,useEffect} from "react";
import {
    Container,
    Typography,
    Card,
    CardContent,
    Button,
    Chip,
    Grid,
    CircularProgress,
    Alert
} from "@mui/material";

import NotificationFilter from "../components/NotificationFilter";
import useNotifications from "../hooks/useNotifications";
import {deleteNotification,markAsRead} from "../api/notifications";

function NotificationsPage(){

    const {
        notifications,
        setNotifications,
        loading,
        error
    }=useNotifications();

    const [displayNotifications,setDisplayNotifications]=useState([]);
    const [notificationType,setNotificationType]=useState("All");
    const [topN,setTopN]=useState(10);

    const priorityWeight={
        Placement:3,
        Result:2,
        Event:1
    };

    useEffect(()=>{
        filterNotifications(notificationType);
    },[notifications]);

    const filterNotifications=(type)=>{
        setNotificationType(type);

        if(type==="All"){
            setDisplayNotifications(notifications);
            return;
        }

        const filtered=notifications.filter(notification=>notification.Type===type);
        setDisplayNotifications(filtered);
    };

    const showPriorityNotifications=()=>{
        const sorted=[...notifications].sort((a,b)=>{
            if(priorityWeight[b.Type]!==priorityWeight[a.Type]){
                return priorityWeight[b.Type]-priorityWeight[a.Type];
            }

            return new Date(b.Timestamp)-new Date(a.Timestamp);
        });

        setDisplayNotifications(sorted.slice(0,topN));
    };

    const showAllNotifications=()=>{
        filterNotifications(notificationType);
    };

    const handleRead=async(id)=>{
        await markAsRead(id);

        const updated=notifications.map(notification=>
            notification.ID===id
                ?{
                    ...notification,
                    viewed:true
                }
                :notification
        );

        setNotifications(updated);
    };

    const handleDelete=async(id)=>{
        await deleteNotification(id);

        const updated=notifications.filter(notification=>notification.ID!==id);

        setNotifications(updated);
    };

    if(loading){
        return(
            <Container sx={{mt:5,textAlign:"center"}}>
                <CircularProgress/>
                <Typography sx={{mt:2}}>
                    Loading Notifications...
                </Typography>
            </Container>
        );
    }

    if(error){
        return(
            <Container sx={{mt:5}}>
                <Alert severity="error">
                    {error}
                </Alert>
            </Container>
        );
    }

    return(
        <Container sx={{mt:5}}>
            <Typography
                variant="h4"
                align="center"
                gutterBottom
            >
                Notification Dashboard
            </Typography>

            <NotificationFilter
                notificationType={notificationType}
                setNotificationType={filterNotifications}
                topN={topN}
                setTopN={setTopN}
                showAllNotifications={showAllNotifications}
                showPriorityNotifications={showPriorityNotifications}
            />

            <Grid container spacing={2}>
                {displayNotifications.map(notification=>(
                    <Grid
                        item
                        xs={12}
                        md={6}
                        key={notification.ID}
                    >
                        <Card>
                            <CardContent>
                                <Typography variant="h6">
                                    {notification.Type}
                                </Typography>

                                <Typography sx={{mt:1}}>
                                    {notification.Message}
                                </Typography>

                                <Typography
                                    color="text.secondary"
                                    sx={{mt:1}}
                                >
                                    {notification.Timestamp}
                                </Typography>

                                <Chip
                                    sx={{mt:2}}
                                    label={notification.viewed?"Viewed":"New"}
                                    color={notification.viewed?"default":"success"}
                                />

                                <Grid
                                    container
                                    spacing={2}
                                    sx={{mt:2}}
                                >
                                    {!notification.viewed&&(
                                        <Grid item>
                                            <Button
                                                variant="contained"
                                                onClick={()=>handleRead(notification.ID)}
                                            >
                                                Mark as Viewed
                                            </Button>
                                        </Grid>
                                    )}

                                    <Grid item>
                                        <Button
                                            color="error"
                                            variant="outlined"
                                            onClick={()=>handleDelete(notification.ID)}
                                        >
                                            Delete
                                        </Button>
                                    </Grid>
                                </Grid>
                            </CardContent>
                        </Card>
                    </Grid>
                ))}
            </Grid>
        </Container>
    );
}

export default NotificationsPage;