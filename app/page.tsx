import AboutUs from "./components/AboutUs";
import Club from "./components/Club";
import Demo from "./components/Demo";
import Events from "./components/Events";
import Footer from "./components/Footer";
import Header from "./components/Header";
import Main from "./components/Main";
import Offer from "./components/Offer";

export default function Home() {
  return (
    <div>
      <Header />
      <Main />
      <AboutUs />
      <Demo />
      <Offer />
      <Events />
      <Club />
      <Footer />
    </div>
  );
}
