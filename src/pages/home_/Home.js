import {
  React,
  Topscard,
  Table,
  Footer,
  Navbar,
  HomeSlider,
  NewsSlider,
} from "exports";
import "./home.css";
function Home() {
  return (
    <div>
      <Navbar />
      <HomeSlider />
      <NewsSlider />
      <Topscard />
      <Table />
      <Footer />
    </div>
  );
}

export default Home;
