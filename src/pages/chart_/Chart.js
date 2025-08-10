import {
  React,
  useEffect,
  axios,
  useState,
  useParams,
  Link,
  Icon,
  FcSettings,
  BiSearchAlt,
  Divider,
  TradingViewWidget,
} from "exports";

function Chart() {
  const params = useParams();
  const [coininfo, setcoininfo] = useState([]);
  useEffect(() => {
    axios
      .post("https://api.arila.pro/getdata/coininfo", { symbol: params.id })
      .then(({ data }) => {
        // console.log(data)
        setcoininfo({
          icon: data.data[0].image.large,
          symbol: data.data[0].symbol?.toUpperCase(),
          price: data.data[0].market_data.current_price.usd,
          price_change_percent:
            data.data[0].market_data.price_change_percentage_24h_in_currency
              .usd,
          market_cap: data.data[0].market_data.market_cap.usd,
        });
      });
    window.scrollTo(0, 0);
  }, [params.id]);
  // console.log(coininfo.symbol.toUpperCase())
  return (
    <div>
      <br />
      <div className="splitter card padding">
        <div className="row_40">
          <span className="row">
            <Icon size="45px" /> Arila Team
          </span>
          <Link to={`/details/${params.id}`}>
            <span className="row">
              <Icon url={coininfo.icon} size="30px" />
              {coininfo.symbol?.toUpperCase()}USD
            </span>
          </Link>
          <span className="row">
            Current Price: {coininfo.price?.toFixed(2)}$
          </span>
          <span
            className={`row ${
              coininfo.price_change_percent >= 0 ? "green" : "red"
            }`}
          >
            24H change: {coininfo.price_change_percent?.toFixed(3)}%
          </span>
          <span className="row">
            Current Market Cap: {coininfo.market_cap}$
          </span>
        </div>
        <div className="row_40 largfont">
          <span>
            <BiSearchAlt />
          </span>
          <span>
            <FcSettings />
          </span>
        </div>
      </div>
      <br />
      <br />
      <Divider styles={{ height: "700px" }} divider={[1]}>
        <div className="card cover">
          {coininfo.symbol && (
            <TradingViewWidget
              coin={coininfo.symbol?.toUpperCase()}
              theme="dark"
            />
          )}
        </div>
        <div className="card cover"></div>
      </Divider>
      <br />
      <br />
      <br />
      <br />
    </div>
  );
}

export default Chart;
