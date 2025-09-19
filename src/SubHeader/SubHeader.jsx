import './SubHeader.css'
import { useState } from 'react'
import { FaAngleDown } from "react-icons/fa6";
import Dropdown from '../Components/Dropdown.jsx';

const SubHeader = () => {
  const [show, setShow] = useState(false)
  
  return (
    <div className='subheader_container'>
      <article className='subheader_wrapper'>
        <div className='subheader_logo'>
          <h3>Wix Blog</h3>
        </div>
        <div className='subheader_left'>
          <div className='subheader_search'>
            <input/>
            🔍
          </div>
          <div className="header_line"></div>
          <ul>
            <li onClick={()=>
              setShow(!show)
            }>Build Your Website <FaAngleDown/></li>
            <li>Grow Your Business <FaAngleDown/></li>
          </ul>
          <button>Create your website</button>
        </div>
      </article>
      {
        show ? 
        <Dropdown setShow={setShow} /> : null
      }
    </div>
  )
}

export default SubHeader