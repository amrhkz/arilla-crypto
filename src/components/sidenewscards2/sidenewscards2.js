import style from "./sidenewscards2.module.css"
import {React, Component , AiOutlineEye,FaRegComment,GrLike,FiClock, Link} from "exports"



export class Sidenewscards2 extends Component {
  render() {
    return (
      <div style={{justifyContent:this.props.fit?"space-between":"top"}} className={style.container}>
        {this.props.news&&this.props.news.map((news,index)=>{
            return(
                <div className={style.news}>
                    <div><img src={news.image} alt="" /></div>
                    <div style={{display:"flex", flexDirection:"column" ,gap:"2rem"}}>
                        <div className={style.text}><Link><b>{news.title}</b></Link></div>
                        <div className={style.text}><Link>{news.content}</Link></div>
                    </div>
                </div>
            )
        })}
      </div>
    )
  }
}

export default Sidenewscards2