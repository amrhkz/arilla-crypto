import {React} from 'exports'
import style from  "./divider.module.css"

function Divider({styles,divider,children}) {
  return (
    <div className={style.divider} style={styles}>
        {divider&&divider.map((division,index)=>{
            return <div style={{flex:division, height:styles&&styles.height?"100%":"auto"}}>{children&&children[index]}</div>
        })}
    </div>
  )
}

export default Divider