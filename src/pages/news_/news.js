import NewsSection_2 from "components/newsComponents/newsSection_2/newsSection_2";
import NewsSection_3 from "components/newsSection_3/newsSection_3";
import {
  Navbar,
  React,
  Footer,
  NewsSection_1,
} from "exports";

function News() {

  return (
    <div>
      <Navbar/>
      <NewsSection_1/>
      <NewsSection_2/>
      <NewsSection_3/>
      <Footer/>
    </div>
  );
}

export default News;
