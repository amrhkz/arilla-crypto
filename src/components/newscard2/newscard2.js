import style from "./newscard2.module.css";
import {
  React,
  Component,
  AiOutlineEye,
  FaRegComment,
  GrLike,
  FiClock,
} from "exports";

export class Newscard extends Component {
  render() {
    const time = new Date(this.props.stats.time);
    return (
      <div className={style.container}>
        <a href={this.props.url} target="_blank" rel="noreferrer">
          <img src={this.props.image} alt="jn" />
        </a>
        <div>
          <a href={this.props.url} target="_blank" rel="noreferrer">
            {this.props.title}
          </a>
        </div>
        <br />
        <div>
          <a href={this.props.url} target="_blank" rel="noreferrer">
            {this.props.content}
          </a>
        </div>
        <br />
        <div className={style.stats}>
          <button>
            <img
              style={{
                width: "1.5rem",
                height: "1.5rem",
                borderradius: "50%",
              }}
              src="https://api.arila.pro/assets/arila2.png"
              alt="ada"
            />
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
            {time.getHours() + ":" + time.getMinutes()}
          </button>
        </div>
      </div>
    );
  }
}

export default Newscard;
