import { useParams } from "react-router-dom";

function HomeF() {

    const {username,age} = useParams();
    console.log(username);
    return (<> functional component </>  );
}

export default HomeF;