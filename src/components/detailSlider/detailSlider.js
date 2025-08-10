import { React, useState } from "exports";
import { Swiper, SwiperSlide } from "swiper/react";

import "swiper/css";
import "./detailSlider.css";

function DetailSlider() {
  return (
    <>
      <div class="carousel">
        <Swiper className="mySwiper">
          <SwiperSlide>
            <img src="./img/banner_2.jpg" />
          </SwiperSlide>
          <SwiperSlide>
            <img src="./img/banner_1.jpg" />
          </SwiperSlide>
          <SwiperSlide>
            <img src="./img/banner_3.jpg" />
          </SwiperSlide>
        </Swiper>
      </div>
    </>
  );
}

export default DetailSlider;