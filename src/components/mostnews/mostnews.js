import style from "./mostnews.module.css";
import {
  React,
  FiShare2,
  AiOutlineEye,
  GrLike,
  AiFillLike,
  AiFillEye,
} from "exports";

function Mostnews({ number, news }) {
  return (
    <div className={style.container}>
      <div className={style.header}>
        {number === 0 ? (
          <>
            <div
              style={{
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
              }}
            >
              <AiFillLike
                style={{
                  backgroundColor: "#00AE77",
                  borderRadius: "50%",
                  padding: "0.2rem",
                  color: "white",
                }}
              />
            </div>
            <h3>Most Liked</h3>
          </>
        ) : number === 1 ? (
          <>
            <div
              style={{
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
              }}
            >
              <AiFillEye
                style={{
                  backgroundColor: "#00AE77",
                  borderRadius: "50%",
                  padding: "0.2rem",
                  color: "white",
                }}
              />
            </div>
            <h3>Most Viewed</h3>
          </>
        ) : (
          <>
            <div
              style={{
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
              }}
            >
              <FiShare2
                style={{
                  backgroundColor: "#00AE77",
                  borderRadius: "50%",
                  padding: "0.2rem",
                  color: "white",
                }}
              />
            </div>
            <h3>Most Shared</h3>
          </>
        )}
      </div>
      <div>
        {news?.map((news_, index) => {
          return (
            <div className={style.news}>
              <div
                style={{ width: "2rem", textAlign: "center", color: "#00AE77" }}
              >
                {index + 1}
              </div>
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  width: "100%",
                }}
              >
                <div className={style.text}>
                  <b>
                    <a href={news_.url} target="_blank" rel="noreferrer">
                      {news_?.title}
                    </a>
                  </b>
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
                    {number === 0 ? (
                      <>
                        <GrLike />
                        {news_?.stats?.views}
                      </>
                    ) : number === 1 ? (
                      <>
                        <AiOutlineEye />
                        {news_?.stats?.likes}
                      </>
                    ) : (
                      <>
                        <FiShare2 />
                        {news_?.stats?.shares}
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default Mostnews;
