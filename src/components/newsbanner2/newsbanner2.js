import style from "./newsbanner2.module.css";
import {
  React,
  Component,
  AiOutlineEye,
  FaRegComment,
  GrLike,
  FiClock,
} from "exports";

export class Newsbanner2 extends Component {
  render() {
    return (
      <div className={style.container}>
        <img src={this.props.img} alt="dsa" />
        {this.props.stats && (
          <div>
            <div className={style.stats}>
              <button>
                <img src="https://api.arila.pro/assets/arila2.png" alt="ada" />
                Arila Team
              </button>
              <button>
                <AiOutlineEye />
                {this.props.stats.views}
              </button>
              <button>
                <FaRegComment />
                {this.props.stats.comments}
              </button>
              <button>
                <GrLike />
                {this.props.stats.likes}
              </button>
              <button>
                <FiClock />
                {this.props.stats.time}
              </button>
            </div>
          </div>
        )}
        <div className={style.text}>
          <b>{this.props.title}</b>
        </div>
        <div className={style.text}>{this.props.text}</div>
      </div>
    );
  }
}

export default Newsbanner2;
