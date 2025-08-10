import style from "./newsbanner.module.css";
import {
  React,
  useState,
  AiOutlineEye,
  FaRegComment,
  AiOutlineLike,
  FiClock,
} from "exports";

function Newsbanner({ news }) {
  const [news_number, setnews_number] = useState(0);
  const time = new Date(news?.[news_number]?.stats?.time);

  return (
    <div className={style.container}>
      <a href={news?.[news_number]?.url} target="_blank" rel="noreferrer">
        <img src={news?.[news_number]?.image} alt="news" />
      </a>
      <div className={style.text}>
        <a href={news.url} target="_blank" rel="noreferrer">
          {news?.[news_number]?.title}
        </a>
      </div>
      <div className={style.bottom}>
        <div>
          <button>
            <img src="https://api.arila.pro/assets/arila2.png" alt="ada" />
            Arila Team
          </button>
          <button>
            <AiOutlineEye />
            {news?.[news_number]?.stats?.views}
          </button>
          <button>
            <FaRegComment />
            {news?.[news_number]?.stats?.comments}
          </button>
          <button>
            <AiOutlineLike />
            {news?.[news_number]?.stats?.likes}
          </button>
          <button>
            <FiClock />
            {time.getHours() + ":" + time.getMinutes()}
          </button>
        </div>
        <div>
          <button
            className={news_number === 0 && style.active}
            value={1}
            onClick={(e) => {
              setnews_number(e.target.value - 1);
            }}
          ></button>
          <button
            className={news_number === 1 && style.active}
            value={2}
            onClick={(e) => {
              setnews_number(e.target.value - 1);
            }}
          ></button>
          <button
            className={news_number === 2 && style.active}
            value={3}
            onClick={(e) => {
              setnews_number(e.target.value - 1);
            }}
          ></button>
          <button
            className={news_number === 3 && style.active}
            value={4}
            onClick={(e) => {
              setnews_number(e.target.value - 1);
            }}
          ></button>
          <button
            className={news_number === 4 && style.active}
            value={5}
            onClick={(e) => {
              setnews_number(e.target.value - 1);
            }}
          ></button>
        </div>
      </div>
    </div>
  );
}

export default Newsbanner;
