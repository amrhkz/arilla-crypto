//--------------------------------------------------------------
//react
export { default as React } from "react";
export { Component, useState, useEffect, useRef } from "react";
export { default as ReactDOM } from "react-dom/client";
export {
  BrowserRouter,
  Routes,
  Route,
  Link,
  NavLink,
  useParams,
  Outlet,
  useLocation,
  useOutletContext,
  Navigate,
} from "react-router-dom";
export { default as axios } from "axios";

//--------------------------------------------------------------
//icons

export { RiFilter2Line } from "react-icons/ri";

export {
  AiOutlineLink,
  AiOutlineSearch,
  AiOutlineInfoCircle,
  AiFillEye,
  AiFillLike,
  AiOutlineLike,
  AiOutlineEye,
  AiOutlineRise,
  AiOutlineFall,
  AiFillTwitterCircle,
  AiFillCaretDown,
  AiFillCaretUp,
  AiFillCaretLeft,
  AiFillCaretRight,
  AiOutlineCaretDown,
  AiOutlineCaretUp,
  AiOutlineCaretLeft,
  AiOutlineCaretRight,
} from "react-icons/ai";

export { FaRegComment, FaExchangeAlt } from "react-icons/fa";

export { GrMenu, GrLike, GrBitcoin, GrCode } from "react-icons/gr";

export { IoIosPeople, IoIosArrowForward } from "react-icons/io";

export { MdOutlineBookmarkAdd } from "react-icons/md";

export {
  FiClock,
  FiShare2,
  FiExternalLink,
  FiChevronDown,
  FiChevronUp,
  FiChevronLeft,
  FiChevronRight,
} from "react-icons/fi";

export { TiArrowSortedDown, TiArrowSortedUp } from "react-icons/ti";
export { FcSettings } from "react-icons/fc";

export {
  BsFillMoonFill,
  BsSunFill,
  BsCalendar2Date,
  BsThreeDots,
  BsCaretUpFill,
  BsCaretDownFill,
  BsCaretLeftFill,
  BsCaretRightFill,
  BsChevronDown,
  BsChevronLeft,
  BsChevronRight,
  BsChevronUp,
} from "react-icons/bs";

export {
  BiSearchAlt,
  BiChevronRight,
  BiChevronDown,
  BiChevronUp,
  BiChevronLeft,
} from "react-icons/bi";

export { RxCorners } from "react-icons/rx";

//--------------------------------------------------------------
//pages
export { default as Home } from "pages/home_/Home";
export { default as Sign } from "pages/sign_/Sign";
export { default as Details } from "pages/detailes_/Details";
export { default as Overview } from "pages/detailes_/subdetails_/overview/Overview";
export { default as Markets } from "pages/detailes_/subdetails_/markets/Markets";
export { default as HistoricalData } from "pages/detailes_/subdetails_/historicaldata/HistoricalData";
export { default as Detailed_news } from "pages/detailes_/subdetails_/news/Detailed_news";
export { default as Estimates } from "pages/detailes_/subdetails_/estimates/Estimates";
export { default as Chart } from "pages/chart_/Chart";
export { default as Arbitrage } from "pages/arbitrage_/Aarbitrage";
export { default as Cryptos } from "pages/cryptos_/Cryptos";
export { default as Forex } from "pages/forex_/Forex";
export { default as News } from "pages/news_/news";
export { default as About } from "pages/about_/About";
export { default as Exchanges } from "pages/exchanges_/Exhchanges";

//--------------------------------------------------------------
//components
export { default as Navbar } from "components/navbar/Navbar";
export { default as LeftSwiperSec_2 } from "components/newsComponents/newsSection_2/leftSwiperSec_2";
export { default as RightSwiperSec_2 } from "components/newsComponents/newsSection_2/rightSwiperSec_2";
export { default as MidSwiperSec_2 } from "components/newsComponents/newsSection_2/midSwiperSec_2";
export { default as NewsCardSec_3 } from "components/newsSection_3/newsCardSec_3";
export { default as HomeSlider } from "components/homeSlider/homeSlider";
export { default as NewsSection_1 } from "components/newssection1/newsSection_1";
export { default as Signcomponent } from "components/sign/signcomponent";
export { default as DetailSlider } from "components/detailSlider/detailSlider";
export { default as NewsSlider } from "components/newsSlider/newsSlider";
export { default as CryptosSlider } from "components/cryptosSwiper/cryptosSwiper";
export { default as Footer } from "components/footer/footer";
export { default as Divider } from "components/divider/Divider";
export { default as Icon } from "components/icon/Icon";
export { default as Newscard } from "components/newscard/newscard";
export { default as Newscard2 } from "components/newscard2/newscard2";
export { default as Topscard } from "components/topscard/topscard";
export { default as Table } from "components/table/table";
export { default as Sidenewscards } from "components/sidenewscards/sidenewscards";
export { default as Sidenewscards2 } from "components/sidenewscards2/sidenewscards2";
export { default as Newsbanner } from "components/newsbanner/newsbanner";
export { default as Newsbanner2 } from "components/newsbanner2/newsbanner2";
export { default as Mostnews } from "components/mostnews/mostnews";
export { default as Pagination } from "components/pagination/pagination";
export { default as TradingViewWidget } from "components/tradingview/Tradingview";

//--------------------------------------------------------------
//assetes

//helpers

export { default as debounce } from "helpers/debounce";
