import events from '../data/events.json';   
import Event from './Event';
import NavigationBar from './NavBar';

function Events () {
    console.log(events);
    return ( <>

{events.map((event,i)=><Event key={i} event={event}></Event>)}
    </> );
}

export default  Events;