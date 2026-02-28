import { useParams } from "react-router-dom";
import useCountStore from "./store";

function HomeF() {

    const {username,age} = useParams();
    const { count} = useCountStore();
    console.log(count)
    console.log(username);
    return (<> functional component {count} </>  );
}

export default HomeF;