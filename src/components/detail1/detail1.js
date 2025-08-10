import style from "./detail1.module.css"
import {React,TiArrowForward, Component,FiChevronDown,AiOutlineLink,AiOutlineSearch,GrCode,IoIosPeople ,FiExternalLink,FiShare2,MdOutlineBookmarkAdd,TiArrowSortedDown,TiArrowSortedUp,AiOutlineInfoCircle,IoIosArrowForward} from "exports"

export class Detail1 extends Component {
  render() {
    const {icon,name,short,watchlistnumber,rank}=this.props
    return (
      <div className={style.container}>
        <div className={style.row1}>
            <div>
                {icon} <h1 style={{fontSize:"2.1rem"}}>{name}</h1><span style={{backgroundColor:"#EFF2F5",padding:"0.2rem 0.4rem",borderRadius:"1rem"}}>{short}</span>
            </div>
            <div><MdOutlineBookmarkAdd style={{fontSize:"1.5rem",border:"1px solid #00AE77",background:"none",color:"#00AE77",width:"3rem",height:"3rem",borderRadius:"0.7rem",padding:"0.6rem"}}/><FiShare2 style={{fontSize:"1.5rem",border:"1px solid #00AE77",background:"none",color:"#00AE77",width:"3rem",height:"3rem",borderRadius:"0.7rem",padding:"0.6rem"}}/></div>
        </div> 
        <div className={style.row2}>
            <span>Rank #{rank}</span>
            <span>Coin</span>
            <span>On {watchlistnumber} Watchlists</span>
        </div>
        <div className={style.row3}>
            <button><AiOutlineLink/>bitcoin.org<FiExternalLink/></button>
            <button><AiOutlineSearch/>Explorer<FiChevronDown/></button>
            <button><IoIosPeople/>Community<FiChevronDown/></button>
            <button><GrCode/>Source code<FiExternalLink/></button>
        </div>
        <div className={style.row4}>
            <h4>Tags:</h4>
            <div>
                <button>Minable</button>
                <button>PoW</button>
                <button>SHA-256</button>
                <button>Store Of Value</button>
                <button>View All<IoIosArrowForward/></button>
            </div>
        </div>
      </div>
    )
  }
}

export default Detail1