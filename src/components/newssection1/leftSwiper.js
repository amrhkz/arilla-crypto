import "./leftSwiper.css";
import React, { useRef, useState } from "exports";
import { Swiper, SwiperSlide } from "swiper/react";

import "swiper/css";
import "swiper/css/pagination";

import { Pagination } from "swiper/modules";

export default function LeftSwiperSec_2() {
  return (
    <Swiper
      pagination={{
        dynamicBullets: true,
      }}
      className="mySwiper"
    >
      <SwiperSlide>
        <div className="left-swiper-card">
          <div className="card-top">
            <img src="img/news_1.jpg" />
          </div>
          <div className="card-bottom">
            <h3>News 1</h3>
            <p>
              viverra justo nec ultrices dui sapien eget mi proin sed libero
              enim sed faucibus turpis in eu mi bibendum neque egestas congue
              quisque egestas diam in arcu cursus euismod quis viverra nibh
            </p>
            <button>Read More</button>
          </div>
        </div>
      </SwiperSlide>
      <SwiperSlide>
        <div className="left-swiper-card">
          <div className="card-top">
            <img src="img/news_2.jpg" />
          </div>
          <div className="card-bottom">
            <h3>News 2</h3>
            <p>
              viverra justo nec ultrices dui sapien eget mi proin sed libero
              enim sed faucibus turpis in eu mi bibendum neque egestas congue
              quisque egestas diam in arcu cursus euismod quis viverra nibh
            </p>
            <button>Read More</button>
          </div>
        </div>
      </SwiperSlide>
      <SwiperSlide>
        <div className="left-swiper-card">
          <div className="card-top">
            <img src="img/news_3.jpg" />
          </div>
          <div className="card-bottom">
            <h3>News 3</h3>
            <p>
              viverra justo nec ultrices dui sapien eget mi proin sed libero
              enim sed faucibus turpis in eu mi bibendum neque egestas congue
              quisque egestas diam in arcu cursus euismod quis viverra nibh
            </p>
            <button>Read More</button>
          </div>
        </div>
      </SwiperSlide>
      <SwiperSlide>
        <div className="left-swiper-card">
          <div className="card-top">
            <img src="img/news_4.jpg" />
          </div>
          <div className="card-bottom">
            <h3>News 4</h3>
            <p>
              viverra justo nec ultrices dui sapien eget mi proin sed libero
              enim sed faucibus turpis in eu mi bibendum neque egestas congue
              quisque egestas diam in arcu cursus euismod quis viverra nibh
            </p>
            <button>Read More</button>
          </div>
        </div>
      </SwiperSlide>
    </Swiper>
  );
}
