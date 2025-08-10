import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";
import "./newsSlider.css";


export default function NewsSlider() {
  return (
    <>
      <div class="news-carousel">
        <Swiper
          slidesPerView={3}
          spaceBetween={30}
        >
          <SwiperSlide>
            <div class="news-card">
              <img src="/img/1.jpeg" alt="" />
              <p>
                Coinbase challenges SEC stance on cryptocurrency classification
                amid FTX's recovery plans
              </p>
              <div class="icons">
                <span>
                  <i class="bx bxs-like"></i>
                  <span>200</span>
                </span>
                <span>
                  <i class="bx bx-message-square-dots"></i>
                  <span>12</span>
                </span>
                <span>
                  <i class="bx bx-hourglass"></i>
                  <span>2</span>
                </span>
              </div>
            </div>
          </SwiperSlide>
          <SwiperSlide>
            <div class="news-card">
              <img src="/img/2.jpeg" alt="" />
              <p>
                Coinbase challenges SEC stance on cryptocurrency classification
                amid FTX's recovery plans
              </p>
              <div class="icons">
                <span>
                  <i class="bx bxs-like"></i>
                  <span>200</span>
                </span>
                <span>
                  <i class="bx bx-message-square-dots"></i>
                  <span>12</span>
                </span>
                <span>
                  <i class="bx bx-hourglass"></i>
                  <span>2</span>
                </span>
              </div>
            </div>
          </SwiperSlide>
          <SwiperSlide>
            <div class="news-card">
              <img src="/img/3.jpeg" alt="" />
              <p>
                Coinbase challenges SEC stance on cryptocurrency classification
                amid FTX's recovery plans
              </p>
              <div class="icons">
                <span>
                  <i class="bx bxs-like"></i>
                  <span>200</span>
                </span>
                <span>
                  <i class="bx bx-message-square-dots"></i>
                  <span>12</span>
                </span>
                <span>
                  <i class="bx bx-hourglass"></i>
                  <span>2</span>
                </span>
              </div>
            </div>
          </SwiperSlide>
          <SwiperSlide>
            <div class="news-card">
              <img src="/img/5.jpeg" alt="" />
              <p>
                Coinbase challenges SEC stance on cryptocurrency classification
                amid FTX's recovery plans
              </p>
              <div class="icons">
                <span>
                  <i class="bx bxs-like"></i>
                  <span>200</span>
                </span>
                <span>
                  <i class="bx bx-message-square-dots"></i>
                  <span>12</span>
                </span>
                <span>
                  <i class="bx bx-hourglass"></i>
                  <span>2</span>
                </span>
              </div>
            </div>
          </SwiperSlide>
          <SwiperSlide>
            <div class="news-card">
              <img src="/img/7.jpeg" alt="" />
              <p>
                Coinbase challenges SEC stance on cryptocurrency classification
                amid FTX's recovery plans
              </p>
              <div class="icons">
                <span>
                  <i class="bx bxs-like"></i>
                  <span>200</span>
                </span>
                <span>
                  <i class="bx bx-message-square-dots"></i>
                  <span>12</span>
                </span>
                <span>
                  <i class="bx bx-hourglass"></i>
                  <span>2</span>
                </span>
              </div>
            </div>
          </SwiperSlide>
          <SwiperSlide>
            <div class="news-card">
              <img src="/img/8.jpeg" alt="" />
              <p>
                Coinbase challenges SEC stance on cryptocurrency classification
                amid FTX's recovery plans
              </p>
              <div class="icons">
                <span>
                  <i class="bx bxs-like"></i>
                  <span>200</span>
                </span>
                <span>
                  <i class="bx bx-message-square-dots"></i>
                  <span>12</span>
                </span>
                <span>
                  <i class="bx bx-hourglass"></i>
                  <span>2</span>
                </span>
              </div>
            </div>
          </SwiperSlide>
        </Swiper>
      </div>
    </>
  );
}
