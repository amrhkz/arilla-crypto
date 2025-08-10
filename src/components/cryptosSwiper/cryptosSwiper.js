import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";
import "./cryptosSwiper.css";

export default function CryptosSlider() {
  return (
    <div class="cryptos-carousel">
      <Swiper slidesPerView={2} spaceBetween={30}>
        <SwiperSlide>
          <div class="coin-detail">
            <div class="left-detail">
              <div class="detail-item">
                <div class="item-row">
                  <img src="/img/coin-1.svg" alt="" />
                  <span>Bitcoin | BTC</span>
                </div>
                <div class="item-row">$0.00003338</div>
                <div class="item-row">0.02% (1d)</div>
              </div>
              <div class="detail-item">Market cap</div>
              <div class="detail-item">Volume (24h)</div>
              <div class="detail-item">Volume / Market cap (24h)</div>
              <div class="detail-item">Self-reported circulation</div>
              <div class="detail-item">Total supply</div>
              <div class="detail-item">Max.supply</div>
            </div>
            <div class="right-detail"></div>
          </div>
        </SwiperSlide>
        <SwiperSlide>
          <div class="coin-detail">
            <div class="left-detail">
              <div class="detail-item">
                <div class="item-row">
                  <img src="/img/coin-2.svg" alt="" />
                  <span>Ethereum | ETH</span>
                </div>
                <div class="item-row">$0.00003338</div>
                <div class="item-row">0.02% (1d)</div>
              </div>
              <div class="detail-item">Market cap</div>
              <div class="detail-item">Volume (24h)</div>
              <div class="detail-item">Volume / Market cap (24h)</div>
              <div class="detail-item">Self-reported circulation</div>
              <div class="detail-item">Total supply</div>
              <div class="detail-item">Max.supply</div>
            </div>
            <div class="right-detail"></div>
          </div>
        </SwiperSlide>
        <SwiperSlide>
          <div class="coin-detail">
            <div class="left-detail">
              <div class="detail-item">
                <div class="item-row">
                  <img src="/img/coin-1.svg" alt="" />
                  <span>Bitcoin | BTC</span>
                </div>
                <div class="item-row">$0.00003338</div>
                <div class="item-row">0.02% (1d)</div>
              </div>
              <div class="detail-item">Market cap</div>
              <div class="detail-item">Volume (24h)</div>
              <div class="detail-item">Volume / Market cap (24h)</div>
              <div class="detail-item">Self-reported circulation</div>
              <div class="detail-item">Total supply</div>
              <div class="detail-item">Max.supply</div>
            </div>
            <div class="right-detail"></div>
          </div>
        </SwiperSlide>
        <SwiperSlide>
          <div class="coin-detail">
            <div class="left-detail">
              <div class="detail-item">
                <div class="item-row">
                  <img src="/img/coin-1.svg" alt="" />
                  <span>Bitcoin | BTC</span>
                </div>
                <div class="item-row">$0.00003338</div>
                <div class="item-row">0.02% (1d)</div>
              </div>
              <div class="detail-item">Market cap</div>
              <div class="detail-item">Volume (24h)</div>
              <div class="detail-item">Volume / Market cap (24h)</div>
              <div class="detail-item">Self-reported circulation</div>
              <div class="detail-item">Total supply</div>
              <div class="detail-item">Max.supply</div>
            </div>
            <div class="right-detail"></div>
          </div>
        </SwiperSlide>
        <SwiperSlide>
          <div class="coin-detail">
            <div class="left-detail">
              <div class="detail-item">
                <div class="item-row">
                  <img src="/img/coin-1.svg" alt="" />
                  <span>Bitcoin | BTC</span>
                </div>
                <div class="item-row">$0.00003338</div>
                <div class="item-row">0.02% (1d)</div>
              </div>
              <div class="detail-item">Market cap</div>
              <div class="detail-item">Volume (24h)</div>
              <div class="detail-item">Volume / Market cap (24h)</div>
              <div class="detail-item">Self-reported circulation</div>
              <div class="detail-item">Total supply</div>
              <div class="detail-item">Max.supply</div>
            </div>
            <div class="right-detail"></div>
          </div>
        </SwiperSlide>
        <SwiperSlide>
          <div class="coin-detail">
            <div class="left-detail">
              <div class="detail-item">
                <div class="item-row">
                  <img src="/img/coin-1.svg" alt="" />
                  <span>Bitcoin | BTC</span>
                </div>
                <div class="item-row">$0.00003338</div>
                <div class="item-row">0.02% (1d)</div>
              </div>
              <div class="detail-item">Market cap</div>
              <div class="detail-item">Volume (24h)</div>
              <div class="detail-item">Volume / Market cap (24h)</div>
              <div class="detail-item">Self-reported circulation</div>
              <div class="detail-item">Total supply</div>
              <div class="detail-item">Max.supply</div>
            </div>
            <div class="right-detail"></div>
          </div>
        </SwiperSlide>
      </Swiper>
    </div>
  );
}
