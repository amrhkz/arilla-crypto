import {React} from 'exports'
import style from "./icon.module.css"

function Icon(props) {
    let size={small:"35px",medium:"50px",larg:"100px",smaller:"27px"}
  return (
    <div className={style.icon} style={{...props.styles,backgroundImage:`url(${props.url})`, width:size[props.size]||props.size, height:size[props.size]||props.size }}>
      {props.children}
    </div>
  )
}

export default Icon