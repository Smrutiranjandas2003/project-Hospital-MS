import Hero from "../components/Hero";
import Doctor from "../components/Doctor";
import Biography from "../components/Biography";
import Department from "../components/Department";
import MessageForm from "../components/MessageForm";
import Subscript from "../components/Subscript";
import Location from "../components/Location";

const Home = () => {
  return (
    <div className="container mx-auto px-4 md:px-8 lg:px-12">
      <Hero />
      <Doctor />
      <Biography />
      <Department />
      <MessageForm />
      <Subscript />
      <Location />
    </div>
  );
};

export default Home;
