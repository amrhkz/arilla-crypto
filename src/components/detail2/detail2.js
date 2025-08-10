import style from "./detail2.module.css"
import {React, Component ,TiArrowSortedDown,TiArrowSortedUp,AiOutlineInfoCircle} from "exports"


 
export class Detail2 extends Component {
  render() {
//    const {name,short,price,pricechange,eth,ethchange,low,high,marketcap,dilutedmarketcap,volume
//             ,circulatingsupply,totalsupply,marketcapchange,dilutedmarketcapchange,volumechange,maxsupply,cex,dex} = this.props
        const data = this.props.data
    return (
      <div className={style.container}>
        <div className={`${style.row } ${style.row1}`}>
            <div>{(data.name?data.name:0)} Price ({(data.short?data.short:0)})</div>
            <div>
                <button>Buy<TiArrowSortedDown data-arrow/></button>
                <button>Exchange<TiArrowSortedDown data-arrow/></button>
                <button>Gaming<TiArrowSortedDown data-arrow/></button>
                <button>Crypto<TiArrowSortedDown data-arrow/></button>
            </div>
        </div>
        <div className={`${style.row } ${style.row2}`}>
            <h1>${(data.price?data.price:0)}</h1>
            <span style={{color:"white",backgroundColor:(data.pricechange?data.pricechange:0)>=0?"#00AE77":"red"}}>{(data.pricechange?data.pricechange:0)>=0?<TiArrowSortedUp data-arrow/>:<TiArrowSortedDown data-arrow/>}{(data.pricechange?data.pricechange:0)}%</span>
        </div>
        <div className={`${style.row } ${style.row3}`}>
            <span>{(data.eth?data.eth:0)} ETH</span>
            <span style={{color:(data.pricechange?data.pricechange:0)>=0?"#00AE77":"red"}}>{(data.ethchange?data.ethchange:0)>=0?<TiArrowSortedUp data-arrow/>:<TiArrowSortedDown data-arrow/>}{(data.ethchange?data.ethchange:0)}%</span>
        </div>
        <div className={`${style.row } ${style.row4}`}>
            <span>Low: ${(data.low?data.low:0)}</span>
            <span data-line><span style={{width:`${((data.price?data.price:0)-(data.low?data.low:0))*100/((data.high?data.high:0)-(data.low?data.low:0))}%`,backgroundColor:"#4A4A4A", borderRadius:"1rem",height:"100%"}}></span></span>
            <span>High: ${(data.high?data.high:0)}</span>
            <select>
                <option>24h</option>
                <option>12h</option>
                <option>1h</option>
            </select>
        </div>
        <div className={`${style.row } ${style.row5}`}>
            <div className={style.detailcard} >
                <div>Market Cap<AiOutlineInfoCircle data-info/></div>
                <div><span><b>${(data.marketcap?data.marketcap:0)}</b></span><span style={{color:(data.marketcapchange?data.marketcapchange:0)>=0?"#00AE77":"red"}}>{(data.marketcapchange?data.marketcapchange:0)>=0?<TiArrowSortedUp data-arrow/>:<TiArrowSortedDown data-arrow/>}{(data.marketcapchange?data.marketcapchange:0)} %</span></div>
                <div>
                    <div><span>24h Volume/Market Cap</span><span>0.213 </span></div>
                </div>
            </div>
            <div className={style.detailcard}>
                <div>Fully Diluted Market Cap<AiOutlineInfoCircle data-info/></div>
                <div><span><b>${(data.dilutedmarketcap?data.dilutedmarketcap:0)}</b></span><span style={{color:(data.dilutedmarketcapchange?data.dilutedmarketcapchange:0)>=0?"#00AE77":"red"}}>{(data.dilutedmarketcapchange?data.dilutedmarketcapchange:0)>=0?<TiArrowSortedUp data-arrow/>:<TiArrowSortedDown data-arrow/>}{(data.dilutedmarketcapchange?data.dilutedmarketcapchange:0)} %</span></div>
                <div></div>
            </div>
            <div className={style.detailcard}>
                <div>Volume<AiOutlineInfoCircle data-info/></div>
                <div><span><b>${(data.volume?data.volume:0)}</b></span><span style={{color:(data.volumechange?data.volumechange:0)>=0?"#00AE77":"red"}}>{(data.volumechange?data.volumechange:0)>=0?<TiArrowSortedUp data-arrow/>:<TiArrowSortedDown data-arrow/>}{(data.volumechange?data.volumechange:0)} %</span></div>
                <div>
                    <div><span>CEX Vol<AiOutlineInfoCircle data-info/></span><span>{(data.cex?data.cex:0)}</span></div>                    
                    <div><span>DEX Vol<AiOutlineInfoCircle data-info/></span><span>{(data.dex?data.dex:0)}</span></div>
                </div>
            </div>
            <div className={style.detailcard}>
                <div>Circulating Supply <AiOutlineInfoCircle data-info/></div>
                <div><span style={{display:"flex"}}><b>{(data.circulatingsupply?data.circulatingsupply:0)} {(data.short?data.short:0)}</b><span style={{marginLeft:"auto"}}>{Math.trunc((data.circulatingsupply?data.circulatingsupply:0)*100/(data.maxsupply?data.maxsupply:0))}%</span></span><span style={{width:"100%",backgroundColor:"#EFF2F5",borderRadius:"1rem"}}><span style={{borderRadius:"1rem",backgroundColor:"#4A4A4A", height:"8px",width:`${(data.circulatingsupply?data.circulatingsupply:0)*100/(data.maxsupply?data.maxsupply:0)}%`}}></span></span></div>
                <div>
                    <div><span>Max Supply<AiOutlineInfoCircle data-info/></span><span>{(data.maxsupply?data.maxsupply:0)}</span></div>                    
                    <div><span>Total Supply<AiOutlineInfoCircle data-info/></span><span>{(data.totalsupply?data.totalsupply:0)}</span></div>
                </div>
            </div>
        </div>
      </div>
    )
  }
}

export default Detail2