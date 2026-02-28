
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getallEvents } from "../service/api";

function EventDetails() {
    const {id} = useParams() ; 
    const [event,setEvent] = useState(null);


    useEffect(()=>{
        fetch(); 
    },[id])

    const fetch = async () => {
     const response = await getallEvents(id);
     console.log(response.data);
         setEvent(response.data);
    }
    return ( <>

   { !event ? <h1>not found</h1> : <h1>{event.name}</h1>}
    </> );
}

export default EventDetails;