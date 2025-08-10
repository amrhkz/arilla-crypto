import style from "./list.module.css";
import {
  React,
  Component,
  TiArrowSortedDown,
  TiArrowSortedUp,
  AiOutlineInfoCircle,
} from "exports";

export class List extends Component {
  render() {
    let rowstyle;
    if (this.props.rowdecorated) {
      rowstyle = {
        backgroundColor: "#F9F9F9",
        padding: "0.3rem 0.5rem",
        borderRadius: "0.5rem",
      };
    } else {
      rowstyle = {};
    }
    return (
      <div className={style.container}>
        <div className={style.title}>{this.props.title}</div>
        <div className={style.rows}>
          {this.props.rows.map((row, index) => {
            return (
              <div style={rowstyle} className={style.row}>
                <div className={style.sides}>
                  \{" "}
                  {row.left.map((item) => {
                    return (
                      <>
                        <span style={{ color: `${this.props.indexcolor}` }}>
                          {this.props.indexed && index + 1}
                        </span>
                        {item}
                      </>
                    );
                  })}
                </div>
                <div className={style.sides}>
                  {row.right.map((item) => {
                    return <>{item}</>;
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  }
}

export default List;
