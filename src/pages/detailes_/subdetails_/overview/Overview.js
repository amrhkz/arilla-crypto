import {
  React,
  Link,
  useState,
  axios,
  useEffect,
  Divider,
  RxCorners,
  BsThreeDots,
  AiFillCaretDown,
  useOutletContext,
  Icon,
  BsCalendar2Date,
  FaExchangeAlt,
  IoIosArrowForward,
  Table,
  FiExternalLink,
  Newsbanner2,
  Sidenewscards2,
} from "exports";
import {
  CartesianGrid,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import style from "./overview.module.css";
import { Sparklines, SparklinesLine } from "react-sparklines";
function Overview() {
  const obj = useOutletContext();
  let coininfo = obj.coininfo;

  const [trendings, settrendings] = useState([]);

  const [chartdata, setchartdata] = useState([]);
  const [chartstate, setchartstate] = useState(1);
  const [chartraw, setchartraw] = useState([]);
  const [renderchart, setrenderchart] = useState(false);

  const [article, setarticle] = useState("");

  const [tickers, settickers] = useState([]);

  const [marketRows, setmarketRows] = useState([]);
  const [news, setnews] = useState([]);
  const [bottomcoins, setbottomcoins] = useState([]);

  const [p_open, setp_open] = useState(false);

  // console.log(tickers)

  useEffect(() => {
    axios
      .get("https://api.arila.pro/getdata/cryptos?page=2&rows=10")
      .then((res) => {
        settrendings(res.data.rows);
      });

    axios
      .get("https://api.arila.pro/getdata/cryptos?page=0&rows=8")
      .then((res) => {
        setbottomcoins(res.data.rows);
      });

    // console.log(coininfo)
    axios
      .get(
        `https://api.coingecko.com/api/v3/coins/bitcoin/tickers?depth=true&include_exchange_logo=true`
      )
      .then((res) => {
        // console.log(res.data)
        settickers(
          res.data.tickers.map((ticker) => {
            return {
              icon: ticker.market.logo,
              name: ticker.market.name,
              trade_url: ticker.trade_url,
              base: ticker.base,
              target: ticker.target,
              price: ticker.last,
              depth_plus_2: ticker.cost_to_move_up_usd,
              depth_minus_2: ticker.cost_to_move_down_usd,
              volume: ticker.volume,
              volume_percent: undefined,
              confidence: undefined,
              liquidity_score: undefined,
              update: undefined,
            };
          })
        );
      });

    axios.get("https://api.arila.pro/getdata/websitenews").then((res) => {
      setnews(res.data.data);
    });
    // console.log(obj.chartraw)
    // setchartraw(obj.chartdata)
  }, []);

  // console.log(tickers)
  useEffect(() => {
    setarticle(coininfo.article);
  }, [coininfo]);

  useEffect(() => {
    axios
      .post(`https://api.arila.pro/getdata/chartData`, {
        pair: "BTCUSDT",
        count: 100,
      })
      .then((res) => {
        // console.log(res.data)
        setchartraw(
          res.data.data.D1.map((data) => {
            return [data[6], Number(data[4])];
          })
        );
      });
  }, [chartstate]);

  useEffect(() => {
    if (chartraw && chartraw.length > 0) {
      setchartdata(
        chartraw.map((rawdata) => {
          let date = new Date(rawdata[0]);
          let time =
            date.getDate() +
            "-" +
            date.getHours() +
            "-" +
            date.getMinutes() +
            "-" +
            date.getSeconds();
          return {
            time: time,
            value: rawdata[1]?.toFixed(2),
          };
        })
      );
      setrenderchart(true);
    } else setrenderchart(false);
    // console.log(chartraw[0])
  }, [chartraw]);

  useEffect(() => {
    if (tickers.length > 0) {
      setmarketRows(
        tickers.slice(0, 8).map((ticker, index) => {
          var row = [
            index + 1,
            <a href={ticker.trade_url}>
              <span className="row">
                <img className="iconimage" src={ticker.icon} alt="" />
                {ticker.name}
              </span>
            </a>,
            <a href={ticker.trade_url}>
              <span>
                {ticker.base}/{ticker.target} <FiExternalLink />
              </span>
            </a>,
            <span className="row">${ticker.price?.toFixed(2)}</span>,
            <span className="row">${ticker.depth_plus_2?.toFixed(2)}</span>,
            <span className="row">${ticker.depth_minus_2?.toFixed(2)}</span>,
            <span className="row">${ticker.volume?.toFixed(2)}</span>,
            // <span className="row">{ticker.volume_percent}%</span>,
            // <span className="row">{ticker.confidence}</span>,
            // <span className="row">{ticker.liquidity_score}</span>,
            // <span className="row">{ticker.update}</span>,
          ];
          if (window.matchMedia("(max-width: 960px)").matches) {
            row.splice(0, 1);
            row.splice(3, 6);
          }
          return row;
        })
      );
    }
  }, [tickers]);

  var onmobile;
  if (window.matchMedia("(max-width: 960px)").matches) {
    onmobile = true;
  }
  let header = [
    { text: "#", flex: 0.7, className: "mcap" },
    { text: "Source", flex: 1.2, decenter: false },
    { text: "Paires", flex: 1, decenter: true },
    { text: "Price", flex: 1, decenter: false },
    { text: "+2%Depth", flex: 1, className: "mcap" },
    { text: "-2%Depth", flex: 1, className: "mcap" },
    { text: "Volume", flex: 1, className: "mcap" },
    // { text: "Volume%", flex: 1 },
    // { text: "Confidence", flex: 1 },
    // { text: "LiquidityScore", flex: 1 },
    // { text: "Updated", flex: 1 },
  ];

  // console.log(news)

  return (
    <div>
      <br />
      <br />
      <Divider divider={[2, 1]}>
        <div className={style.left}>
          <div className="splitter">
            <h3>Bitcoin to USD Chart</h3>
            <span className="row_2">
              <RxCorners />
              <BsThreeDots />
            </span>
          </div>
          <br />
          <div className={style.chartwrapper}>
            <div className="splitter">
              <div className={style.cutebtns}>
                <button>Price</button>
                <button>Market Cap</button>
                <button>
                  <Link to={`/chart/${coininfo.symbol}`}>Trading view</Link>
                </button>
              </div>
              <br />
              <br />
              <br />
              <br />
              <br />
              <div className={style.cutebtns}>
                <button
                  className={chartstate === 1 ? style.active : style.notactive}
                  onClick={(e) => setchartstate(1)}
                >
                  1D
                </button>
                <button
                  className={chartstate === 7 ? style.active : style.notactive}
                  onClick={(e) => setchartstate(7)}
                >
                  7D
                </button>
                <button
                  className={chartstate === 30 ? style.active : style.notactive}
                  onClick={(e) => setchartstate(30)}
                >
                  1M
                </button>
                <button
                  className={chartstate === 90 ? style.active : style.notactive}
                  onClick={(e) => setchartstate(90)}
                >
                  3M
                </button>
                <button
                  className={
                    chartstate === 365 ? style.active : style.notactive
                  }
                  onClick={(e) => setchartstate(365)}
                >
                  1Y
                </button>
                <button
                  className={
                    chartstate === 180 ? style.active : style.notactive
                  }
                  onClick={(e) => setchartstate(180)}
                >
                  YTD
                </button>
                <button>All</button>
                <button>
                  <BsCalendar2Date />
                </button>
                <button>LOG</button>
              </div>
            </div>
            <div className={style.chart}>
              {renderchart && (
                <ResponsiveContainer width="100%" height="90%">
                  <AreaChart
                    data={chartdata}
                    margin={{ top: 10, right: 30, left: 20, bottom: 0 }}
                  >
                    <defs>
                      <linearGradient
                        id="colorPv"
                        x1="0"
                        y1="0"
                        x2="0"
                        y2="0.9"
                      >
                        <stop
                          offset="0%"
                          stopColor="var(--green)"
                          stopOpacity={0.8}
                        />
                        <stop
                          offset="95%"
                          stopColor="var(--green)"
                          stopOpacity={0}
                        />
                      </linearGradient>
                    </defs>
                    <XAxis dataKey="time" />
                    <YAxis
                      type="number"
                      domain={["dataMin-1000", "dataMax+1000"]}
                    />
                    <CartesianGrid x="3" strokeDasharray="3 3" />
                    <Tooltip />
                    <Area
                      strokeWidth={3}
                      type="monotone"
                      dataKey="value"
                      stroke="var(--green)"
                      fillOpacity={1}
                      fill="url(#colorPv)"
                    />
                  </AreaChart>
                </ResponsiveContainer>
              )}
            </div>
          </div>
          <br />
          <h3>BTC to USD Converter</h3>
          <br />
          <div className={style.converter}>
            <div className="splitter">
              <span className="row">
                <Icon url={coininfo.icon} size="smaller"></Icon>
                {coininfo.name}
                <span className="wrapper_1">
                  {coininfo.symbol?.toUpperCase()}
                </span>
              </span>
              <span>1</span>
            </div>
            <div>
              <Icon size="60px">
                <FaExchangeAlt />
              </Icon>
            </div>
            <div className="splitter">
              <span className="row">
                <Icon
                  styles={{
                    color: "var(--green)",
                    backgroundColor: "#00ae7732",
                  }}
                  size="smaller"
                >
                  $
                </Icon>
                United State Dollar
                <span>USD</span>
              </span>
              <span>${coininfo.price?.toFixed(2)}</span>
            </div>
          </div>
          <br />
          <br />
          <br />
          <br />
          <h3>BTC Price Live Data</h3>
          <br />
          <p className={p_open && style.p_open}>{article}</p>
          <br />
          <div></div>
          <button onClick={() => setp_open(!p_open)}>
            Read {p_open ? "Less" : "More"}
          </button>
        </div>
        <div className={style.right}>
          <div>
            <h3>BTC Price Statistics</h3>
            <br />
            <br />
            <h4>Bitcoin Price Today</h4>
            <br />
            <div className={style.list}>
              <span className={style.listrow}>
                Bitcoin Price
                <span className="column">
                  <span>${coininfo.price?.toFixed(2)}</span>
                </span>
              </span>
              <span className={style.listrow}>
                Price Change
                <span className="column">
                  <span>
                    <AiFillCaretDown /> {coininfo.price_change?.toFixed(2)}
                  </span>
                  <span>
                    <AiFillCaretDown />{" "}
                    {coininfo.price_change_percent?.toFixed(2)}
                  </span>
                </span>
              </span>
              <span className={style.listrow}>
                24h Low / 24h High
                <span className="column">
                  <span>${coininfo.low_24h?.toFixed(2)} /</span>
                  <span>${coininfo.high_24h?.toFixed(2)}</span>
                </span>
              </span>
              <span className={style.listrow}>
                Trading Volume
                <span className="column">
                  <span>${coininfo.volume}</span>
                  <span></span>
                </span>
              </span>
              <span className={style.listrow}>
                Volume / Market Cap
                <span className="column">
                  <span>
                    {(coininfo.volume / coininfo.market_cap).toFixed(4)}
                  </span>
                </span>
              </span>
              <span className={style.listrow}>
                Market Dominance
                <span className="column">
                  <span>{coininfo.market_dominance}</span>
                </span>
              </span>
              <span className={style.listrow}>
                Market Rank
                <span className="column">
                  <span>#{coininfo.rank}</span>
                  <span></span>
                </span>
              </span>
            </div>
            <h4>Bitcoin Market Cap</h4>
            <div className={style.list}>
              <span className={style.listrow}>
                Market Cap
                <span className="column">
                  <span>${coininfo.market_cap}</span>
                </span>
              </span>
              <span className={style.listrow}>
                Fully Diluted Market Cap
                <span className="column">
                  <span>${coininfo.fully_diluted_market_cap}</span>
                </span>
              </span>
            </div>
            <br />
            <button className={style.showmore}>show more</button>
          </div>
          <div>
            <h4>Trending Coins and Tokens</h4>
            <div className={style.list}>
              {trendings.slice(0, 5).map((coin) => {
                return (
                  <Link to={`../details/${coin.symbol}`} reloadDocument>
                    <span className={style.listrow}>
                      <span className="row">
                        <Icon size="small" url={coin.icon} />
                        <span>{coin.name}</span>
                        <span>{coin.symbol.toUpperCase()}</span>
                      </span>
                      <span className="column">
                        <span className="wrapper_2">#{coin.rank}</span>
                      </span>
                    </span>
                  </Link>
                );
              })}
            </div>
          </div>
        </div>
      </Divider>
      <br />

      <br />
      <div className="splitter">
        <span className="row">
          <h3>Bitcoin Markets</h3>
          <div className={style.cutebtns}>
            <button>All</button>
            <button>CEX</button>
            <button>DEX</button>
          </div>
        </span>
        <button>
          See All Markets
          <IoIosArrowForward />
        </button>
      </div>
      <br />
      <Table header={header} rows={marketRows}></Table>
      <br />

      <br />

      {onmobile ? (
        <></>
      ) : (
        <>
          <div className="splitter">
            <span className="row">
              <h3>Bitcoin News</h3>
              <span className={style.cutebtns}>
                <button>All</button>
                <button>News</button>
                <button>Alexandaria</button>
                <button>Articles</button>
              </span>
            </span>
            <button>
              See All
              <IoIosArrowForward />
            </button>
          </div>
          <br />
          <Divider divider={[2, 1.8]} styles={{ height: "700px" }}>
            <div className="cover">
              <Newsbanner2
                title={news[0]?.title}
                text={news[0]?.content}
                img={news[0]?.image}
                stats={news[0]?.stats}
              />
            </div>
            <div className="cover">
              <Sidenewscards2 fit news={news.slice(1, 20)} />
            </div>
          </Divider>
          <br />
        </>
      )}
      <br />
      {onmobile ? (
        <></>
      ) : (
        <>
          <h3>People Also Watch</h3>
          <br />
          <Divider styles={{ height: "180px" }} divider={[1, 1, 1, 1, 1, 1]}>
            {bottomcoins.map((coin) => {
              return (
                <div className="padding card cover column_2">
                  <Divider divider={[1, 2]}>
                    <span>
                      <Icon url={coin.icon} size="small"></Icon>
                    </span>
                    <span className="column_2">
                      <span>
                        <h3>{coin.name}</h3>
                      </span>
                      <span>${coin.price}</span>
                      <span className="row">
                        <AiFillCaretDown />
                        {coin.percent_24h}
                      </span>
                    </span>
                  </Divider>
                  <div className="cover padding">
                    <Sparklines data={coin.sparkline}>
                      <SparklinesLine color="blue" />
                    </Sparklines>
                  </div>
                </div>
              );
            })}
          </Divider>
          <br />
        </>
      )}
      <br />
      <br />
      <br />
    </div>
  );
}

export default Overview;
