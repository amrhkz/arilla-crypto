import { React, useState , Link, NavLink } from "exports";
import "./navbar.css";

function Navbar() {
  function toggleSidebar(){
    document.querySelector(".sidebar").classList.toggle("close");
  }
  function openSidebar(){
    document.querySelector(".sidebar").classList.remove("close");
  }
  function toggleMode(){
    document.querySelector("body").classList.toggle("dark");
    if (document.querySelector("body").classList.contains("dark")) {
      document.querySelector(".mode-text").innerText = "Light Mode";
    } else {
      document.querySelector(".mode-text").innerText = "Dark Mode";
    }
  }
  return (
    <div class="sidebar close">
      <header>
        <div class="image-text">
          <span class="image">
            <img src="logo192.png" alt="logo" />
          </span>
          <div class="text header-text">
            <span class="name">Coding Lab</span>
            <span class="profession">Web developer</span>
          </div>
        </div>
        <i class="bx bx-chevron-right toggle" onClick={toggleSidebar}></i>
      </header>
      <div class="menu-bar">
        <div class="menu">
          <li class="search-box" onClick={openSidebar}>
            <i class="bx bx-search icon"></i>
            <input type="text" placeholder="Search..." />
          </li>
          <ul class="menu-links">
            <li class="nav-link">
              <NavLink to="/">
                <i class="bx bx-home-alt icon"></i>
                <span class="text nav-text">Home</span>
              </NavLink>
            </li>
            <li class="nav-link">
              <NavLink to="/cryptos">
                <i class="bx bx-bitcoin icon"></i>
                <span class="text nav-text">Cryptos</span>
              </NavLink>
            </li>
            <li class="nav-link">
              <NavLink to="/news">
                <i class="bx bx-news icon"></i>
                <span class="text nav-text">News</span>
              </NavLink>
            </li>
            <li class="nav-link">
              <NavLink to="/forex">
                <i class="bx bx-chart icon"></i>
                <span class="text nav-text">Forex</span>
              </NavLink>
            </li>
            <li class="nav-link">
              <NavLink to="/exchanges">
                <i class="bx bx-recycle icon"></i>
                <span class="text nav-text">Exchanges</span>
              </NavLink>
            </li>
            <li class="nav-link">
              <NavLink to="/analyzer">
                <i class="bx bx-pie-chart-alt-2 icon"></i>
                <span class="text nav-text">Analyzer</span>
              </NavLink>
            </li>
            <li class="nav-link">
              <NavLink to="/forum">
                <i class="bx bx-chat icon"></i>
                <span class="text nav-text">Forum</span>
              </NavLink>
            </li>
            <li class="nav-link">
              <NavLink to="/token">
                <i class="bx bx-wallet icon"></i>
                <span class="text nav-text">Token</span>
              </NavLink>
            </li>
          </ul>
        </div>
        <div class="bottom-content">
          <li class="dropside">
            <a href="#" class="dropside-content">
              <i class="bx bx-world icon"></i>
              <span class="text dropside-text">Language</span>
              <div class="dropside-menu">
                <div>English</div>
                <div>French</div>
                <div>Dutch</div>
              </div>
            </a>
          </li>
          <li class="sign-toggle">
            <NavLink to="/sign-in">
              <i class="bx bx-log-out icon"></i>
              <span class="text nav-text">Log in | Log out</span>
            </NavLink>
          </li>
          <li class="mode">
            <div class="moon-sun">
              <i class="bx bx-moon icon moon"></i>
              <i class="bx bx-sun icon sun"></i>
            </div>
            <div className="toggle-switch" onClick={toggleMode}>
              <span className="switch"></span>
            </div>
            <span className="mode-text text">
            </span>
          </li>
        </div>
      </div>
    </div>
  );
}

export default Navbar;
