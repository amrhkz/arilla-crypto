import style from "./newscard.module.css";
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
    return (
      <div className={style.container}>
        <a href={this.props.url} target={"_blank"} rel="noreferrer">
          <img src={this.props.img} alt="" />
        </a>
        <div>
          <a href={this.props.url} target={"_blank"} rel="noreferrer">
            <b>{this.props.title}</b>
          </a>
        </div>
        <br />
        <div>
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
    );
  }
}

export default Newscard;
