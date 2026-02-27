
import { useParams } from "react-router-dom";
import events from "../data/events.json";
function EventDetails() {
    const {id} = useParams() ; 
    const event = events.find(e => e.id == id);
    return ( <>

   { !event ? <h1>not found</h1> : <h1>{event.name}</h1>}
    </> );
}

export default EventDetails;