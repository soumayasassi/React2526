import { useEffect, useState } from "react";
import { Alert, Button, Card } from "react-bootstrap";
import { Link } from "react-router-dom";

function Event(props) {
  const [event, setEvent] = useState(props.event);
  const [showAlert, setShowAlert] = useState(false);
  const [msg, setMsg] = useState("like");
  useEffect(() => {console.log("Component mounted")},[])
  useEffect(() => {console.log("Component updated")},[])
  useEffect(() => {console.log("component updated")},[showAlert])
  const show = () => {
    setShowAlert(true);
    setTimeout(() => {
      setShowAlert(false);
    }, 2000);
  }
  const update = () => {
    setEvent({
      ...event,
      nbTickets: event.nbTickets - 1,
      nbParticipants: event.nbParticipants + 1
    })
    show();
  }

  const change = () => {
    msg === "like" ? setMsg("dislike") : setMsg("like");
    /*if (msg === "like") {
      setMsg("dislike");
    }
    else {
      setMsg("like");
    }*/
  }
  return (<>
    {showAlert && <Alert variant="success">You booked an event!</Alert>}
    <Card style={{ width: '18rem' }}>

      <Card.Img variant="top" src={`/images/${event.nbTickets == 0 ? "sold_out.png" : event.img}`} />
      <Card.Body>
        <Card.Title><Link to={`/event/${event.id}`}>{event.name}</Link></Card.Title>
        <Card.Text>
          Nb Tickets : {event.nbTickets} tickets left
        </Card.Text>
        <Card.Text>
          Nb Participants :  {event.nbParticipants} participants
        </Card.Text>
        <Button onClick={update} disabled={event.nbTickets === 0}>Book</Button>
        <Button variant="secondary" onClick={change}>{msg}</Button>
      </Card.Body>
    </Card>

  </>);
}

export default Event;