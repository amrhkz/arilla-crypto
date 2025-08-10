import React, { Component , NavLink} from "exports";
import "./footer.css";

class Footer extends Component {
  render() {
    return (
      <footer>
      <div class="row">
        <div class="col">
          <img src="./logo192.png" class="logo" />
          <p>
            Lorem ipsum dolor sit amet consectetur, adipisicing elit. Quo modi
            enim voluptatibus esse aspernatur cumque fugiat, explicabo dolores
            nisi totam minus eligendi similique laboriosam libero.
          </p>
        </div>
        <div class="col">
          <h3>
            Links
            <div class="underline"><span></span></div>
          </h3>
          <ul>
            <li><NavLink to="/">Home</NavLink></li>
            <li><NavLink to="/cryptos">Cryptos</NavLink></li>
            <li><NavLink to="/news">News</NavLink></li>
            <li><NavLink to="/forex">Forex</NavLink></li>
            <li><NavLink to="/exchanges">Exchanges</NavLink></li>
          </ul>
        </div>
        <div class="col">
          <h3>
            Newsletter
            <div class="underline"><span></span></div>
          </h3>
          <form class="news-letter">
            <i class="bx bx-envelope"></i>
            <input type="email" placeholder="Enter your email id" required />
            <button type="submit">
              <i class="bx bx-chevron-right"></i>
            </button>
          </form>
          <div class="social-icons">
            <i class="bx bxl-facebook"></i>
            <i class="bx bxl-twitter"></i>
            <i class="bx bxl-whatsapp"></i>
            <i class="bx bxl-pinterest"></i>
          </div>
        </div>
      </div>
      <hr />
      <p class="copyright">Arila Pro © 2023 - All Rights Reserved</p>
    </footer>
    );
  }
}

export default Footer;