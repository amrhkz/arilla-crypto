import {
  React,
  useEffect,
  useState,
  axios,
  useOutletContext,
  FiExternalLink,
  Table,
} from "exports";

function Markets() {
  const { coininfo } = useOutletContext();

  const [tickers, settickers] = useState([]);
  const [marketRows, setmarketRows] = useState([]);

  useEffect(() => {
    axios.get(`http://localhost:5000/tickers/${coininfo.id}`).then((res) => {
      settickers(res.data.tickers);
    });
  }, []);

  useEffect(() => {
    if (tickers.length > 0) {
      setmarketRows(
        tickers.map((ticker, index) => {
          return [
            index + 1,
            <a href={ticker.trade_url}>
              <span className="row">
                <img className="iconimage" src={ticker.market.logo} alt="" />
                {ticker.market.name}
              </span>
            </a>,
            <a href={ticker.trade_url}>
              <span>
                {ticker.base}/{ticker.target} <FiExternalLink />
              </span>
            </a>,
            <span className="row">${ticker.last.toFixed(2)}</span>,
            <span className="row">
              ${ticker.cost_to_move_up_usd.toFixed(2)}
            </span>,
            <span className="row">
              ${ticker.cost_to_move_down_usd.toFixed(2)}
            </span>,
            <span className="row">${ticker.volume.toFixed(2)}</span>,
            // <span className="row">{20.78}%</span>,
            // <span className="row">high</span>,
            // <span className="row">{1.021}</span>,
            // <span className="row">recently</span>,
          ];
        })
      );
    }
  }, [tickers]);

  let header = [
    { text: "#", flex: 0.7 },
    { text: "Source", flex: 1.2, decenter: true },
    { text: "Paires", flex: 1 },
    { text: "Price", flex: 1 },
    { text: "+2%Depth", flex: 1 },
    { text: "-2%Depth", flex: 1 },
    { text: "Volume", flex: 1 },
    // { text: "Volume%", flex: 1 },
    // { text: "Confidence", flex: 1 },
    // { text: "LiquidityScore", flex: 1 },
    // { text: "Updated", flex: 1 },
  ];

  return (
    <div>
      <br />
      <br />
      <Table header={header} rows={marketRows}></Table>
      <br />
      <br />
      <br />
      <br />
    </div>
  );
}

export default Markets;
