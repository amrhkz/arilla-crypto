import "./topscard.css";
import {
  React,
  Component,
} from "exports";

export class Topscard extends Component {
  render() {
    return (
      <div class="top-gainers">
        <div class="coins-tops">
          <div class="coins-card">
            <div class="card-top">
              <h4>Top Gainers</h4>
              <a href="#">More</a>
            </div>
            <div class="card-bottom">
              <div class="row-2">
                <div class="col-2 col-rank">1</div>
                <div class="col-2 col-name">
                  <img src="/img/coin-1.svg" alt="" />
                  <p>NWT / USDT</p>
                </div>
                <div class="col-2 col-ch">13.75%</div>
                <div class="col-2 col-mc">500,000$</div>
              </div>
              <div class="row-2">
                <div class="col-2 col-rank">2</div>
                <div class="col-2 col-name">
                  <img src="/img/coin-2.svg" alt="" />
                  MNC / USDT
                </div>
                <div class="col-2 col-ch">13.75%</div>
                <div class="col-2 col-mc">500,000$</div>
              </div>
              <div class="row-2">
                <div class="col-2 col-rank">3</div>
                <div class="col-2 col-name">
                  <img src="/img/coin-3.svg" alt="" />
                  SUSHI / USDT
                </div>
                <div class="col-2 col-ch">13.75%</div>
                <div class="col-2 col-mc">500,000$</div>
              </div>
            </div>
          </div>
          <div class="coins-card">
            <div class="card-top">
              <h4>Top Gainers</h4>
              <a href="#">More</a>
            </div>
            <div class="card-bottom">
              <div class="row-2">
                <div class="col-2 col-rank">1</div>
                <div class="col-2 col-name">
                  <img src="/img/coin-1.svg" alt="" />
                  NWT / USDT
                </div>
                <div class="col-2 col-ch">13.75%</div>
                <div class="col-2 col-mc">500,000$</div>
              </div>
              <div class="row-2">
                <div class="col-2 col-rank">2</div>
                <div class="col-2 col-name">
                  <img src="/img/coin-2.svg" alt="" />
                  MNC / USDT
                </div>
                <div class="col-2 col-ch">13.75%</div>
                <div class="col-2 col-mc">500,000$</div>
              </div>
              <div class="row-2">
                <div class="col-2 col-rank">3</div>
                <div class="col-2 col-name">
                  <img src="/img/coin-3.svg" alt="" />
                  SUSHI / USDT
                </div>
                <div class="col-2 col-ch">13.75%</div>
                <div class="col-2 col-mc">500,000$</div>
              </div>
            </div>
          </div>
          <div class="coins-card hide-row-2">
            <div class="card-top">
              <h4>Top Gainers</h4>
              <a href="#">More</a>
            </div>
            <div class="card-bottom">
              <div class="row-2">
                <div class="col-2 col-rank">1</div>
                <div class="col-2 col-name">
                  <img src="/img/coin-1.svg" alt="" />
                  NWT / USDT
                </div>
                <div class="col-2 col-ch">13.75%</div>
                <div class="col-2 col-mc">500,000$</div>
              </div>
              <div class="row-2">
                <div class="col-2 col-rank">2</div>
                <div class="col-2 col-name">
                  <img src="/img/coin-2.svg" alt="" />
                  MNC / USDT
                </div>
                <div class="col-2 col-ch">13.75%</div>
                <div class="col-2 col-mc">500,000$</div>
              </div>
              <div class="row-2">
                <div class="col-2 col-rank">3</div>
                <div class="col-2 col-name">
                  <img src="/img/coin-3.svg" alt="" />
                  SUSHI / USDT
                </div>
                <div class="col-2 col-ch">13.75%</div>
                <div class="col-2 col-mc">500,000$</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }
}

export default Topscard;
