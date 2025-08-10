import { React, Table, Navbar, Footer, NewsSection_1 } from "exports";
import NewsSection_2 from "components/newsComponents/newsSection_2/newsSection_2";

function Cryptos() {
  return (
    <div>
      <Navbar />
      <NewsSection_1 />
      <NewsSection_2 />
      <Table />
      <Footer />
    </div>
  );
}

export default Cryptos;
