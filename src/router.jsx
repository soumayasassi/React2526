import App from "./App";
import Events from "./Components/Events";
import HomeF from "./Components/HomeF";
import { createBrowserRouter } from "react-router-dom";
import NotFound from "./Components/NotFound";
import EventDetails from "./Components/EventDetails";
import AddEvent from "./Components/AddEvent";
import UpdateEvent from "./Components/UpdateEvent";
export const router = createBrowserRouter([
     {
    path : "/events" , 
    element : <Events/> 
  },
   {
    path : "/event/:id" ,
    element : <EventDetails/>
  },
  {
    path : "/add",
    element : <AddEvent/>
  },
{
    path : "/update/:id",
    element : <UpdateEvent/>
  },
  {
    path: "/",
    element: <App />,

  },
  {
    path: "/home/:username/:age",
    element: <HomeF />
  },
  {
    path : "*",
    element : <NotFound/>
  },
  
])