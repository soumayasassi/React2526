import App from "./App";
import Events from "./Components/Events";
import HomeF from "./Components/HomeF";
import { createBrowserRouter } from "react-router-dom";
import NotFound from "./Components/NotFound";
import EventDetails from "./Components/EventDetails";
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