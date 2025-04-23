
import { useLoaderData } from "react-router";
import DoctorsContainer from "../Components/DoctorsContainer";
import Hero from "../Components/Hero";

const Home = () => {
    const data = useLoaderData();
  
    return(
        <div>
            <Hero/>
            <DoctorsContainer doctors={data}/>
        </div>
    );
  };
  
  export default Home;