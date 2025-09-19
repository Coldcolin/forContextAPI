import "./Header.css"
import { FaAngleDown } from "react-icons/fa6";

const Header = () => {
  return (
    <div className="header_container">
      <article className="header_subcontainer">
        <div className="header_right">
          <div className="header_logo">
            <h2>WIX</h2>
          </div>
          <div className="header_details">
            <ul>
              <li>Product <FaAngleDown/></li>
              <li>Solutions <FaAngleDown/></li>
              <li>Resources <FaAngleDown/></li>
              <li>Pricing</li>
            </ul>
          </div>
          <div className="header_line"></div>
          <div className="header_list">
            <ul>
              <li>Wixel</li>
              <li>Wix Studio</li>
              <li>Enterprice</li>
            </ul>
          </div>
        </div>
        <div className="header_left">
          <div className="header_globe">🌐</div>
          <div className="header_line"></div>
          <div className="header_loginInfo">Log In</div>
        </div>
      </article>
    </div>
  )
}

export default Header