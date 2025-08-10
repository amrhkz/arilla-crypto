import style from "./sidenewscards.module.css";
import {
  React,
  AiOutlineEye,
  FaRegComment,
  GrLike,
  FiClock,
  Link,
} from "exports";

function Sidenewscards({ news }) {
  return (
    <div className={style.container}>
      {news?.map((news_, index) => {
        const time = new Date(news_.stats.time);
        return (
          <div className={style.news}>
            <div style={{ color: "#00AE77" }}>
              <b>{index + 1}</b>
            </div>
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
              }}
            >
              <div className={style.text}>
                <Link>{news_?.title}</Link>
              </div>
              <div className={style.stats}>
                <button>
                  <img
                    src="https://api.arila.pro/assets/arila2.png"
                    alt="ada"
                  />
                  Arila Team
                </button>
                <button>
                  <AiOutlineEye />
                  {news_?.stats?.views}
                </button>
                <button>
                  <FaRegComment />
                  {news_?.stats?.comments}
                </button>
                <button>
                  <GrLike />
                  {news_?.stats?.likes}
                </button>
                <button>
                  <FiClock />
                  {time.getHours() + ":" + time.getMinutes()}
                </button>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

export default Sidenewscards;
