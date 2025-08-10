import {React,useEffect,Divider, Icon,axios,useState} from "exports"
import style from "./arbitrage.module.css"


function Aarbitrage() {

  const [coin, setcoin] = useState("BTC");
  const [buy, setbuy] = useState([]);
  const [sell, setsell] = useState([]);

  const [readycoins, setreadycoins] = useState([]);

  useEffect(() => {
    
    axios.get("https://api.arila.pro/getdata/cryptos?page=1&rows=20")
    .then(res=>{
      setreadycoins(res.data.rows)
    })
    
    window.scrollTo(0,0) 


  }, []); 

  console.log(coin)
  
  useEffect(() => {
    axios.post("https://api.arila.pro/getdata/arbitrage",{coinName:coin})
    .then(res=>{
      console.log(res.data)
      setbuy(res.data.bestBuy.slice(0,10))
      setsell(res.data.bestSell.slice(0,10))
    })
    
  }, [coin]);

  return (
    <div>
      <br />
      <br />
      <br />
      <br />
      <h1>ARBITRAGE</h1>
      <br />
      <br />
      <p>Community showcases the latest cryptocurrency updates published by projects from all parts of the crypto universe.</p>
      <br />
      <br />
      <br />
      <h3>Coin</h3>
      <br />
      <br />
      <br />
      <select className={style.select} onChange={e=>{setcoin(e.target.value)}}>
        <option value="" hidden>Select Coin</option>
       {readycoins.map(coin=>{
        return(
          <option value={coin.name.replace("USDT","")}>{coin.name.replace("USDT","")}</option>
        )
       })}
      </select>
      <br />
      <br />
      <br />
      <Divider styles={{gap:"2rem"}} divider={[1,1]}>
        <div className="card cover padding column_2">
          <br />
          <h2 className="green">Best Exchanges For buy</h2>
          <br /><br />
          {buy.map(exchange=>{
            return(
              <>
                <div className="splitter padding wrapper_3">
                  <span className="row"><Icon url={exchange.icon} size="small"/>{exchange.EXname}</span>
                  <span>{exchange.price}</span>
                </div>
              </>
            )
          })}
        </div>
        <div className="card cover padding column_2">
          <br />
          <h2 className="green">Best Exchanges For sell</h2>
          <br /><br />
          {sell.map(exchange=>{
            return(
              <>
                <div className="splitter padding wrapper_3">
                  <span className="row"><Icon url={exchange.icon} size="small"/>{exchange.EXname}</span>
                  <span>{exchange.price}</span>
                </div>
              </>
            )
          })}
        </div>
      </Divider>
      <br />
      <br />
      <br />
      <br />
      <br />
      <br />
      <br />
      <br />
      <br />
      <br />
    </div>
  )
}

export default Aarbitrage