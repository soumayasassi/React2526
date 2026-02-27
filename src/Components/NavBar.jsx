import { Navbar } from "react-bootstrap";
import { NavLink } from "react-router-dom";

function NavigationBar() {
    return (<>
    <Navbar bg="light" expand="lg">
  <Navbar.Brand href="#home">Event App</Navbar.Brand>
  <Navbar.Toggle aria-controls="basic-navbar-nav" />
  <Navbar.Collapse id="basic-navbar-nav">
    <NavLink to="/">Home</NavLink> 
    {' | '}
    <NavLink to="/events">Events</NavLink>
    </Navbar.Collapse>
</Navbar>
    </>  );
}

export default NavigationBar;