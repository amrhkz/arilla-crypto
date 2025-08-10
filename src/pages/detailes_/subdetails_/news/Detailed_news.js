import {React,Link,Icon,Divider,useState,useEffect,axios,Newsbanner2,Sidenewscards2,FiChevronDown,
  useOutletContext,FaExchangeAlt} from 'exports'
import style from './detailed_news.module.css'

function Detailed_news() {

  const obj=useOutletContext()
  let coininfo = obj.coininfo

  const [trendings, settrendings] = useState([]);
  const [news, setnews] = useState([]);

  useEffect(() => {
    axios.get("https://api.arila.pro/getdata/cryptos?page=2&rows=10")
  .then(res=>{
    settrendings(res.data.rows)
  })

    
  axios.get("https://api.arila.pro/getdata/websitenews")
  .then(res=>{
    setnews(res.data.data)
  })

    
  }, []);

  return (
    <div>
      <br />
      <br />
      <Divider divider={[2,1]}>
        <div className={style.left}>
          <div className='splitter'>
            <span className='row'>
              <h2>{coininfo.name} News </h2>
              <div className={style.cutebtns}>
                <button>All</button>
                <button>News</button>
                <button>Alexandaria</button>
                <button>Articles</button>
              </div>
            </span> 
            <button>See All<FiChevronDown/></button>
          </div>
          <br />
          <div className='cover_row column_3'>
            <Newsbanner2 title={news[0]&&news[0].title} text={news[0]&&news[0].content} img={news[0]&&news[0].image} stats={{views:10,comments:10,likes:10,time:"20:30"}}/>
            <br />
            <Sidenewscards2 news={news.slice(1,15)}/>
          </div>
        </div>
        <div className={style.right}>
          <div className=' padding cover_row cover_column card'>
            <h2>BTC to USD Converter</h2>
            <br /><br />
            <div className='roundborder card'>
              <div className={style.converter}>
                <div className="splitter">
                  <span className="row">
                    <Icon url={coininfo.icon} size="smaller" ></Icon>
                    {coininfo.name}
                    <span className="wrapper_1">{coininfo.symbol&&coininfo.symbol.toUpperCase()}</span>
                  </span>
                  <span>1</span>
                </div>
                <div>
                  <Icon size="40px"><FaExchangeAlt/></Icon>
                </div>
                <div className="splitter">
                  <span className="row">
                    <Icon styles={{color:"var(--green)",backgroundColor:"#00ae7732"}} size="smaller">$</Icon>
                    United State Dollar
                    <span>USD</span>
                  </span>
                  <span>${coininfo.price.toFixed(2)}</span>
                </div>

              </div>
            </div>
            <br />
            <h4 style={{margin:"15px"}}>Trending Coins and Tokens</h4>
            <br />
            <div className={style.list}>
              {trendings.slice(0,5).map((coin)=>{
                return (
                  <Link to={`../details/${coin.name.replace("USDT","")}`} reloadDocument>
                    <span className={style.listrow}>
                      <span className="row">
                        <Icon size="small" url={coin.icon}/>
                        <span>{coin.name}</span>
                        <span>{coin.symbol.toUpperCase()}</span>
                      </span> 
                      <span className="column">
                        <span className="wrapper_2">#{coin.market_cap_rank}</span>
                      </span>
                    </span>
                  </Link>
                )
              })}
            </div>
          </div>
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
    </div>
  )
}

export default Detailed_news