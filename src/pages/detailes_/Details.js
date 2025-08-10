import {
  React,
  Outlet,
  useEffect,
  useState,
  useParams,
  axios,
  Divider,
  Icon,
  FiShare2,
  MdOutlineBookmarkAdd,
  AiOutlineLink,
  FiExternalLink,
  AiOutlineSearch,
  FiChevronDown,
  IoIosPeople,
  GrCode,
  AiFillCaretDown,
  AiOutlineInfoCircle,
  NavLink,
  AiFillCaretUp,
} from "exports";
import style from "./details.module.css";

function Details() {
  const params = useParams();
  const [coininfo, setcoininfo] = useState({});
  // console.log(coininfo)

  useEffect(() => {
    //get coininfo
    axios
      .post("https://api.arila.pro/getdata/coininfo", { symbol: params.id })
      .then(({ data }) => {
        // console.log(data)
        setcoininfo({
          icon: data.data[0].image.large,
          name: data.data[0].name,
          symbol: data.data[0].symbol?.toUpperCase(),
          id: data.data[0].id,
          rank: data.data[0].market_data.market_cap_rank,
          watchlist: undefined,
          links: undefined,
          communities: undefined,
          source_code: undefined,
          tags: ["tag", "tag", "tag", "tag", "tag", "tag", "tag", "tag", "tag"],
          price: data.data[0].market_data.current_price.usd,
          price_change: data.data[0].market_data.price_change_24h,
          price_change_percent:
            data.data[0].market_data.price_change_percentage_24h_in_currency
              .usd,
          price_convert_eth: data.data[0].market_data.current_price.eth,
          price_convert_btc: data.data[0].market_data.current_price.btc,
          price_convert_eth_change_percent:
            data.data[0].market_data.price_change_percentage_24h_in_currency
              .eth,
          price_convert_btc_change_percent:
            data.data[0].market_data.price_change_percentage_24h_in_currency
              .btc,
          low_24h: data.data[0].market_data.low_24h.usd,
          low_1m: undefined,
          low_1y: undefined,
          high_24h: data.data[0].market_data.high_24h.usd,
          high_1m: undefined,
          high_1y: undefined,
          market_cap: data.data[0].market_data.market_cap.usd,
          market_cap_change_percent:
            data.data[0].market_data.market_cap_change_percentage_24h,
          fully_diluted_market_cap:
            data.data[0].market_data.fully_diluted_valuation.usd,
          fully_diluted_market_cap_change_percent: undefined,
          volume: data.data[0].market_data.total_volume.usd,
          volume_change_percent: undefined,
          dex_volume: undefined,
          cex_volume: undefined,
          circulating_supply: data.data[0].market_data.circulating_supply,
          total_supply: data.data[0].market_data.total_supply,
          max_supply: data.data[0].market_data.max_supply,
          market_dominance: undefined,
          article: data.data[0].description.en,
        });
      });

    window.scrollTo(0, 0);
  }, []);

  // console.log(chartdata)
  return (
    <div className={style.maincontainer}>
      <br />
      <br />
      <br />
      <br />
      <Divider styles={{ height: "430px" }} divider={[1.2, 2]}>
        <div className={style.left}>
          <div className={style.left_l1}>
            <Icon url={coininfo.icon} size="medium"></Icon>
            <h1>{coininfo.name}</h1>
            <h5 className="wrapper_1">{coininfo.symbol?.toUpperCase()}</h5>
            <span>
              <MdOutlineBookmarkAdd />
            </span>
            <span>
              <FiShare2 />
            </span>
          </div>
          <div className={style.left_l2}>
            <span>Rank #{coininfo.rank}</span>
            <span>Coin</span>
            <span>On {coininfo.watchlist} WatchLists</span>
          </div>
          <div className={style.left_l3}>
            <button>
              <AiOutlineLink />
              {coininfo.links?.homepage ?? "link"}
              <FiExternalLink />
            </button>
            <button>
              <AiOutlineSearch />
              Explorer
              <FiChevronDown />
            </button>
            <button>
              <IoIosPeople />
              Community
              <FiChevronDown />
            </button>
            <button>
              <GrCode />
              Source code
              <FiExternalLink />
            </button>
          </div>
          <div className={style.left_l4}></div>
        </div>
        <div className={style.right}>
          <div className={style.right_l1}>
            <div className={style.right_l1_l1}>
              <h4>
                {coininfo.name} Price ({coininfo.symbol?.toUpperCase()})
              </h4>
              <button>
                Buy
                <AiFillCaretDown />
              </button>
              <button>
                Exchange
                <AiFillCaretDown />
              </button>
              <button>
                Gaming
                <AiFillCaretDown />
              </button>
              <button>
                Earn Crypto
                <AiFillCaretDown />
              </button>
            </div>
            <div className={style.right_l1_l2}>
              <h1>${coininfo.price?.toFixed(2)}</h1>
              <span>
                <AiFillCaretDown /> {coininfo.price_change_percent?.toFixed(2)}%
              </span>
            </div>
            <div className={style.right_l1_l3}>
              <span>{coininfo.price_convert_eth?.toFixed(2)} ETH</span>
              <span
                className={
                  coininfo.price_convert_eth_change_percent < 0 && "red"
                }
              >
                {coininfo.price_convert_eth_change_percent < 0 ? (
                  <AiFillCaretDown />
                ) : (
                  <AiFillCaretUp />
                )}{" "}
                {coininfo.price_convert_eth_change_percent?.toFixed(2)}
              </span>
            </div>
            <div className={style.right_l1_l3}>
              <span>{coininfo.price_convert_btc?.toFixed(2)} BTC</span>
              <span
                className={
                  coininfo.price_convert_btc_change_percent < 0 && "red"
                }
              >
                {coininfo.price_convert_btc_change_percent < 0 ? (
                  <AiFillCaretDown />
                ) : (
                  <AiFillCaretUp />
                )}{" "}
                {coininfo.price_convert_btc_change_percent?.toFixed(2)}
              </span>
            </div>
            <div className={style.right_l1_l4}>
              <span>Low: ${coininfo.low_24h?.toFixed(2)}</span>
              <span>
                <span></span>
              </span>
              <span>High: ${coininfo.high_24h?.toFixed(2)}</span>
              <select>
                <option>24H</option>
              </select>
            </div>
          </div>
          <div className={style.right_l2}>
            <div>
              <div>
                <span>
                  Market Cap <AiOutlineInfoCircle />
                </span>
                <span>${coininfo.market_cap}</span>
                <span
                  className={
                    coininfo.market_cap_change_percent < 0 ? "red" : "green"
                  }
                >
                  {coininfo.market_cap_change_percent < 0 ? (
                    <AiFillCaretDown />
                  ) : (
                    <AiFillCaretUp />
                  )}{" "}
                  {coininfo.market_cap_change_percent}%
                </span>
              </div>
              <div>
                <span>
                  24H Volume/Market Cap{" "}
                  <span>
                    {(coininfo.volume / coininfo.market_cap).toFixed(4)}
                  </span>
                </span>
                <span></span>
              </div>
            </div>
            <div>
              <div>
                <span>
                  Fully Diluted Market Cap <AiOutlineInfoCircle />
                </span>
                <span>${coininfo.fully_diluted_market_cap}</span>
                <span>
                  <AiFillCaretDown />{" "}
                  {coininfo.fully_diluted_market_cap_change_percent}%
                </span>
              </div>
              <div>
                <span></span>
                <span></span>
              </div>
            </div>
            <div>
              <div>
                <span>
                  Volume <AiOutlineInfoCircle />
                </span>
                <span>${coininfo.volume}</span>
                <span>
                  <AiFillCaretDown /> {coininfo.volume_change_percent}%
                </span>
              </div>
              <div>
                <span>
                  CEX Vol <AiOutlineInfoCircle />
                  <span>${coininfo.cex_volume}</span>
                </span>
                <span>
                  DEX Vol <AiOutlineInfoCircle />
                  <span>${coininfo.dex_volume}</span>
                </span>
              </div>
            </div>
            <div>
              <div>
                <span>
                  Circulating Supply <AiOutlineInfoCircle />
                </span>
                <span>
                  {coininfo.circulating_supply} {coininfo.symbol?.toUpperCase()}
                  <span>
                    {(
                      (coininfo.circulating_supply * 100) /
                      coininfo.max_supply
                    ).toFixed(1)}
                  </span>
                  %
                </span>
                <span>
                  <span></span>
                </span>
              </div>
              <div>
                <span>
                  Max Supply
                  <AiOutlineInfoCircle />
                  <span>{coininfo.max_supply}</span>
                </span>
                <span>
                  Total Supply
                  <AiOutlineInfoCircle />
                  <span>{coininfo.total_supply}</span>
                </span>
              </div>
            </div>
          </div>
        </div>
      </Divider>
      <br />
      <br />
      <br />
      <div className={style.btnfield}>
        <NavLink
          style={({ isActive }) => {
            return {
              backgroundColor: isActive ? "var(--green)" : "",
              color: isActive ? "white" : "black",
            };
          }}
          className={style.detailbtns}
          to=""
          end
        >
          Overview
        </NavLink>
        <NavLink
          style={({ isActive }) => {
            return {
              backgroundColor: isActive ? "var(--green)" : "",
              color: isActive ? "white" : "black",
            };
          }}
          className={style.detailbtns}
          to="markets"
        >
          Markets
        </NavLink>
        <NavLink
          style={({ isActive }) => {
            return {
              backgroundColor: isActive ? "var(--green)" : "",
              color: isActive ? "white" : "black",
            };
          }}
          className={style.detailbtns}
          to="historicaldata"
        >
          Historical Data
        </NavLink>
        <NavLink
          style={({ isActive }) => {
            return {
              backgroundColor: isActive ? "var(--green)" : "",
              color: isActive ? "white" : "black",
            };
          }}
          className={style.detailbtns}
          to="news"
        >
          News
        </NavLink>
        <NavLink
          style={({ isActive }) => {
            return {
              backgroundColor: isActive ? "var(--green)" : "",
              color: isActive ? "white" : "black",
            };
          }}
          className={style.detailbtns}
          to="estimates"
        >
          Price Estimates
        </NavLink>
        <NavLink
          style={({ isActive }) => {
            return {
              backgroundColor: isActive ? "var(--green)" : "",
              color: isActive ? "white" : "black",
            };
          }}
          className={style.detailbtns}
          to="moreinfo"
          end
        >
          More Info
        </NavLink>
      </div>
      <br />
      <hr />
      <Outlet context={{ coininfo }} />
    </div>
  );
}

export default Details;
