import React from 'react'
import { useContext } from 'react'
import { StateContext } from '../context/Context'

const Dropdown = ({setShow}) => {
    const {activeState, setActiveState } = useContext(StateContext)
    const CardsToShow = activeState 
    const UpdateShow = setActiveState
//   console.log(CardsToShow);

  return (
    <div className='sub_buildlist'>
        <ul>
          <li 
            className={CardsToShow === "Website Essentials"? 'active' : ""}
            onClick={()=> {
              setShow(false)
              UpdateShow("Website Essentials")
            }}
          >Website Building</li>
          <li
            className={CardsToShow === "Domain Name&setup"? 'active' : ""}
            onClick={()=> {
              setShow(false)
              UpdateShow("Domain Name&setup")
            }}
          >Domain Name&setup</li>
          <li
            className={CardsToShow === "Website Inspiration"? 'active' : ""}
            onClick={()=>{
               setShow(false)
               UpdateShow("Website Inspiration")
            }}
          >Website Inspiration</li>
          <li
            className={CardsToShow === "Portfolio Websites"? 'active' : ""}
             onClick={()=>{
               setShow(false)
               UpdateShow("Portfolio Websites")
            }}
          >Portfolio Websites</li>
          <li
            className={CardsToShow === "Blog like pro"? 'active' : ""}
             onClick={()=>{
               setShow(false)
               UpdateShow("Blog like pro")
            }}
          >Blog like pro</li>
          <li
            className={CardsToShow === "Wix Expert Guilds"? 'active' : ""}
             onClick={()=>{
               setShow(false)
               UpdateShow("Wix Expert Guilds")
            }}
          >Wix Expert Guilds</li>
        </ul>
      </div>
  )
}

export default Dropdown