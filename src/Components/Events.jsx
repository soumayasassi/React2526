import { useState, useEffect } from "react";
import Event from "./Event";
import { Alert } from "react-bootstrap";
import useEventStore from "../store/useEventStore";
import { useNavigate } from "react-router-dom";
import FavoriteEvents from "./FavoriteEvents";
function Events() {
  const [showalert, setShowAlert] = useState(false);
  const { events, fetchEvents, deleteEvent } = useEventStore();

  const handleDelete = (eventId) => {
    deleteEvent(eventId);
  };

  useEffect(() => {
    fetchEvents();
  }, []);


  const showAlert = () => {
    setShowAlert(true);
    setTimeout(() => {
      setShowAlert(false);
    }, 2000);
  };

  return (
    <>
      {showalert && <Alert> You have booked an event</Alert>}
      {events.map((e, i) => (
        <Event
          event={e}
          key={i}
          showalert={showAlert}
          onDelete={handleDelete}
        ></Event>
      ))}
      {  <FavoriteEvents /> }
    </>
  );
}

export default Events;