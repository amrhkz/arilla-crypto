import {
  React,
  ReactDOM,
  BrowserRouter,
  Routes,
  Route,
  Navigate,
  Home,
  Details,
  Chart,
  Arbitrage,
  Cryptos,
  Forex,
  News,
  About,
  Exchanges,
  Overview,
  Markets,
  HistoricalData,
  Detailed_news,
  Estimates,
  Sign,
} from "exports";

import "./index.css";

const root = ReactDOM.createRoot(document.getElementById("root"));
var onMobile = false;
if (window.matchMedia("(max-width: 960px)").matches) {
  onMobile = true;
}
root.render(
  <BrowserRouter>
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/Sign-in" element={<Sign />} />
      <Route path="/details/:id" element={<Details />}>
        <Route index element={<Overview />} />
        <Route path="markets" element={<Markets />} />
        <Route path="historicaldata" element={<HistoricalData />} />
        <Route path="news" element={<Detailed_news />} />
        <Route path="estimates" element={<Estimates />} />
      </Route>
      <Route path="/chart/:id" element={<Chart />} />
      <Route path="/arbitrage" element={<Arbitrage />} />
      <Route path="/cryptos" element={<Cryptos />} />
      <Route path="forex" element={<Forex />} />
      <Route path="news" element={<News />} />
      <Route path="/about" element={<About />} />
      <Route path="/exchanges" element={<Exchanges />}></Route>
      <Route path="/*" element={<Navigate index to="/" />} />
    </Routes>
  </BrowserRouter>
);
