import {
  React,
  BsThreeDots,
  FiChevronLeft,
  FiChevronRight,
  useState,
  useEffect,
} from "exports";
import style from "./pagination.module.css";

function Pagination({ pagecount, setpage }) {
  const [current, setcurrent] = useState(1);

  useEffect(() => {
    setpage(current);
    window.scrollTo(0, 0);
  }, [current]);
  return (
    <div className="row ">
      <button
        onClick={() => {
          current > 1 && setcurrent(current - 1);
        }}
      >
        <h1>
          <FiChevronLeft />
        </h1>
      </button>
      {(() => {
        let btns = [];
        if (pagecount <= 10) {
          for (let i = 1; i <= pagecount; i++) {
            btns.push(
              <button
                className={`${current == i && style.active} ${style.btn}`}
                value={i}
                onClick={(e) => {
                  setcurrent(Number(e.target.value));
                }}
              >
                {i}
              </button>
            );
          }
        } else {
          for (let i = 1; i <= 3; i++) {
            btns.push(
              <button
                className={`${current == i && style.active} ${style.btn}`}
                value={i}
                onClick={(e) => {
                  setcurrent(Number(e.target.value));
                }}
              >
                {i}
              </button>
            );
          }
          if (current == 3)
            btns.push(
              <button
                className={`${current == 4 && style.active} ${style.btn}`}
                value={4}
                onClick={(e) => {
                  setcurrent(Number(e.target.value));
                }}
              >
                {4}
              </button>
            );
          if (current == 4)
            btns.push(
              <button
                className={`${current == 4 && style.active} ${style.btn}`}
                value={4}
                onClick={(e) => {
                  setcurrent(Number(e.target.value));
                }}
              >
                {4}
              </button>,
              <button
                className={`${current == 5 && style.active} ${style.btn}`}
                value={5}
                onClick={(e) => {
                  setcurrent(Number(e.target.value));
                }}
              >
                {5}
              </button>
            );
          if (current == 5)
            btns.push(
              <button
                className={`${current == 4 && style.active} ${style.btn}`}
                value={4}
                onClick={(e) => {
                  setcurrent(Number(e.target.value));
                }}
              >
                {4}
              </button>,
              <button
                className={`${current == 5 && style.active} ${style.btn}`}
                value={5}
                onClick={(e) => {
                  setcurrent(Number(e.target.value));
                }}
              >
                {5}
              </button>,
              <button
                className={`${current == 6 && style.active} ${style.btn}`}
                value={6}
                onClick={(e) => {
                  setcurrent(Number(e.target.value));
                }}
              >
                {6}
              </button>
            );
          btns.push(<BsThreeDots />);
          if (current > 5 && current < pagecount - 1) {
            for (let i = current - 1; i <= current + 1; i++) {
              btns.push(
                <button
                  className={`${current == i && style.active} ${style.btn}`}
                  value={i}
                  onClick={(e) => {
                    setcurrent(Number(e.target.value));
                  }}
                >
                  {i}
                </button>
              );
              // console.log(i,current,i<=Number(current)+1,current+1)
            }
            console.log("out of loop");
          }
          if (current > 5 && current < pagecount - 2)
            btns.push(<BsThreeDots />);
          if (current == pagecount - 1)
            btns.push(
              <button
                className={`${current == pagecount - 2 && style.active} ${
                  style.btn
                }`}
                value={pagecount - 2}
                onClick={(e) => {
                  setcurrent(Number(e.target.value));
                }}
              >
                {pagecount - 2}
              </button>,
              <button
                className={`${current == pagecount - 1 && style.active} ${
                  style.btn
                }`}
                value={pagecount - 1}
                onClick={(e) => {
                  setcurrent(Number(e.target.value));
                }}
              >
                {pagecount - 1}
              </button>
            );
          if (current == pagecount)
            btns.push(
              <button
                className={`${current == pagecount - 1 && style.active} ${
                  style.btn
                }`}
                value={pagecount - 1}
                onClick={(e) => {
                  setcurrent(Number(e.target.value));
                }}
              >
                {pagecount - 1}
              </button>
            );

          btns.push(
            <button
              className={`${current == pagecount && style.active} ${style.btn}`}
              value={pagecount}
              onClick={(e) => {
                setcurrent(Number(e.target.value));
              }}
            >
              {pagecount}
            </button>
          );
        }
        return btns;
      })()}
      <button
        onClick={() => {
          current < pagecount && setcurrent(current + 1);
        }}
      >
        <h1>
          <FiChevronRight />
        </h1>
      </button>
    </div>
  );
}

export default Pagination;
