import "./table.css";
import { React } from "exports";

function Table() {
  return (
    <div class="price-list">
      <div class="price-table">
        <table class="border-bottom-table">
          <thead>
            <tr>
              <th>#</th>
              <th>Name</th>
              <th>Price</th>
              <th class="table-124ch">1h %</th>
              <th class="table-124ch">24h %</th>
              <th class="table-7dch">7d %</th>
              <th class="table-mc">Market Cap</th>
              <th class="table-volume">Volume 24h</th>
              <th class="table-chart">Last 7 Days</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>1</td>
              <td>
                <span>
                  <img src="/img/coin-1.svg" alt="" />
                  Bitcoin BTC
                </span>
              </td>
              <td>$34,306.34</td>
              <td class="table-124ch">0.26%</td>
              <td class="table-124ch">0.43%</td>
              <td class="table-7dch">12.18%</td>
              <td class="table-mc">$669.9B</td>
              <td class="table-volume">$13,622,012,072</td>
              <td class="table-chart">
                <img src="/img/chart-1.svg" alt="" />
              </td>
            </tr>
            <tr>
              <td>2</td>
              <td>
                <span>
                  <img src="/img/coin-2.svg" alt="" />
                  Ethereum ETH
                </span>
              </td>
              <td>$34,306.34</td>
              <td class="table-124ch">0.26%</td>
              <td class="table-124ch">0.43%</td>
              <td class="table-7dch">12.18%</td>
              <td class="table-mc">$669.9B</td>
              <td class="table-volume">$13,622,012,072</td>
              <td class="table-chart">
                <img src="/img/chart-1.svg" alt="" />
              </td>
            </tr>
            <tr>
              <td>3</td>
              <td>
                <span>
                  <img src="/img/coin-3.svg" alt="" />
                  Tethereus USDT
                </span>
              </td>
              <td>$34,306.34</td>
              <td class="table-124ch">0.26%</td>
              <td class="table-124ch">0.43%</td>
              <td class="table-7dch">12.18%</td>
              <td class="table-mc">$669.9B</td>
              <td class="table-volume">$13,622,012,072</td>
              <td class="table-chart">
                <img src="/img/chart-2.svg" alt="" />
              </td>
            </tr>
            <tr>
              <td>4</td>
              <td>
                <span>
                  <img src="/img/coin-4.svg" alt="" />
                  Binance BNB
                </span>
              </td>
              <td>$34,306.34</td>
              <td class="table-124ch">0.26%</td>
              <td class="table-124ch">0.43%</td>
              <td class="table-7dch">12.18%</td>
              <td class="table-mc">$669.9B</td>
              <td class="table-volume">$13,622,012,072</td>
              <td class="table-chart">
                <img src="/img/chart-1.svg" alt="" />
              </td>
            </tr>
            <tr>
              <td>5</td>
              <td>
                <span>
                  <img src="/img/coin-5.svg" alt="" />
                  Ripple XRP
                </span>
              </td>
              <td>$0.5557</td>
              <td class="table-124ch">0.41%</td>
              <td class="table-124ch">1.29%</td>
              <td class="table-7dch">4.94%</td>
              <td class="table-mc">$29,768,013,847</td>
              <td class="table-volume">$13,622,012,072</td>
              <td class="table-chart">
                <img src="/img/chart-1.svg" alt="" />
              </td>
            </tr>
            <tr>
              <td>6</td>
              <td>
                <span>
                  <img src="/img/coin-6.svg" alt="" />
                  Ripple XRP
                </span>
              </td>
              <td>$0.5557</td>
              <td class="table-124ch">0.41%</td>
              <td class="table-124ch">1.29%</td>
              <td class="table-7dch">4.94%</td>
              <td class="table-mc">$29,768,013,847</td>
              <td class="table-volume">$13,622,012,072</td>
              <td class="table-chart">
                <img src="/img/chart-1.svg" alt="" />
              </td>
            </tr>
            <tr>
              <td>7</td>
              <td>
                <span>
                  <img src="/img/coin-7.svg" alt="" />
                  Ripple XRP
                </span>
              </td>
              <td>$0.5557</td>
              <td class="table-124ch">0.41%</td>
              <td class="table-124ch">1.29%</td>
              <td class="table-7dch">4.94%</td>
              <td class="table-mc">$29,768,013,847</td>
              <td class="table-volume">$13,622,012,072</td>
              <td class="table-chart">
                <img src="/img/chart-1.svg" alt="" />
              </td>
            </tr>
          </tbody>
        </table>
        <div class="table-bottom">
          <div class="pagination">
            <button id="prevPage">Previous</button>
            <span id="pageInfo">Page 1</span>
            <button id="nextPage">Next</button>
          </div>
          <select id="rowsPerPageSelect">
            <option value="5">5</option>
            <option value="10">10</option>
            <option value="20">20</option>
            <option value="50">50</option>
            <option value="100">100</option>
          </select>
        </div>
      </div>
    </div>
  );
}

export default Table;
