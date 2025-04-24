
import { useLoaderData } from "react-router";
import DoctorsContainer from "../Components/DoctorsContainer";
import Hero from "../Components/Hero";
import StatsCounter from "../Components/StatsCounter";

const Home = () => {
    const data = useLoaderData();
  
    return(
        <div>
            <Hero/>
            <DoctorsContainer doctors={data}/>
            <StatsCounter/>
        </div>
    );
  };
  
  export default Home;