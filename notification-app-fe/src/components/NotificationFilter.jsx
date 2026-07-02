import {Box,Button,FormControl,InputLabel,MenuItem,Select} from "@mui/material";

function NotificationFilter({
    notificationType,
    setNotificationType,
    topN,
    setTopN,
    showAllNotifications,
    showPriorityNotifications
}){

    return(
        <Box
            sx={{
                display:"flex",
                gap:2,
                flexWrap:"wrap",
                marginBottom:3
            }}
        >
            <FormControl sx={{minWidth:180}}>
                <InputLabel>Notification Type</InputLabel>

                <Select
                    value={notificationType}
                    label="Notification Type"
                    onChange={(e)=>setNotificationType(e.target.value)}
                >
                    <MenuItem value="All">All</MenuItem>
                    <MenuItem value="Placement">Placement</MenuItem>
                    <MenuItem value="Result">Result</MenuItem>
                    <MenuItem value="Event">Event</MenuItem>
                </Select>
            </FormControl>

            <FormControl sx={{minWidth:120}}>
                <InputLabel>Top N</InputLabel>

                <Select
                    value={topN}
                    label="Top N"
                    onChange={(e)=>setTopN(Number(e.target.value))}
                >
                    <MenuItem value={5}>5</MenuItem>
                    <MenuItem value={10}>10</MenuItem>
                    <MenuItem value={15}>15</MenuItem>
                    <MenuItem value={20}>20</MenuItem>
                </Select>
            </FormControl>

            <Button
                variant="contained"
                onClick={showAllNotifications}
            >
                All Notifications
            </Button>

            <Button
                variant="contained"
                color="success"
                onClick={showPriorityNotifications}
            >
                Priority Notifications
            </Button>
        </Box>
    );
}

export default NotificationFilter;