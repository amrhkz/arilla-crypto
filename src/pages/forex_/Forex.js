import NewsSection_2 from "components/newsComponents/newsSection_2/newsSection_2";
import {
  React,
  useEffect,
  axios,
  Table,
  useState,
  Icon,
  AiOutlineRise,
  AiOutlineFall,
  Navbar,
  Footer,
  LeftSwiperSec_2,
  NewsSection_1,
} from "exports";

function Forex() {
  const [tabledata, settabledata] = useState([]);
  const [rows, setrows] = useState([]);

  useEffect(() => {
    if (tabledata.length > 0) {
      setrows(
        tabledata.slice(0, 14).map((data, index) => {
          let change = Number(
            data.change && data.change.replace("%", "").replace("−", "-")
          );
          var row = [
            <span className="row">
              <Icon
                url={`https://api.arila.pro/assets/${
                  data.name && data.name.substring(0, 2)
                }.svg`}
                size="30px"
              />

              <Icon
                url={`https://api.arila.pro/assets/${
                  data.name && data.name.substring(3, 5)
                }.svg`}
                size="30px"
              />
            </span>,
            <span>{data.price}</span>,
            <span className={`row ${change >= 0 ? "green" : "red"}`}>
              {change >= 0 ? <AiOutlineRise /> : <AiOutlineFall />}
              {change}%
            </span>,
            <span>{data.Bid}</span>,
            <span>{data.Ask}</span>,
            <span>{data.High}</span>,
            <span>{data.Low}</span>,
            <span>{data.Technical}</span>,
          ];

          if (window.matchMedia("(max-width: 960px)").matches) {
            row.splice(3, 4);
          }
          return row;
        })
      );
    }
  }, [tabledata]);

  let header = [
    { text: "Name", flex: 1.3, decenter: true },
    { text: "Price", flex: 1 },
    { text: "Change", flex: 1 },
    { text: "BID", flex: 1, className: "mcap" },
    { text: "Ask", flex: 1, className: "mcap" },
    { text: "High", flex: 1, className: "mcap" },
    { text: "Low", flex: 1, className: "mcap" },
    { text: "Technical", flex: 1 },
  ];

  useEffect(() => {
    //get forex
    axios
      .post("https://api.arila.pro/getdata/forex")
      .then(({ data }) => {
        settabledata(data.data);
      })
      .catch((err) => {
        console.log("did not receive forex_table from Arila api");
      });

    window.scrollTo(0, 0);
  }, []);

  return (
    <div>
      <Navbar/>
      <NewsSection_1/>
      <NewsSection_2/>
      <Table/>
      <Footer/>
    </div>
  );
}

export default Forex;
