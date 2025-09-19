import './App.css'
import Header from './Header/Header'
import SubHeader from './SubHeader/SubHeader'
import Title from './Title/Title'
import Card from './Card/Card'
import { websiteEssentials, DomainName, websiteInsp, portfolioWeb, BlogPro, ExpertGuild} from './CardsDisplay/CardDisplay'
import { useContext, useState } from 'react'
import { StateContext } from './context/Context.jsx'



function App() {
  // const [activeState, setActiveState] = useState("Website Essentials");

  const {activeState, setActiveState } = useContext(StateContext)
  const cardsArr = [
  {
    name: "Website Essentials",
    obj: websiteEssentials,
  },
  {
    name: "Domain Name&setup",
    obj: DomainName,
  },
  {
    name: "Website Inspiration",
    obj: websiteInsp,
  },
  {
    name: "Portfolio Websites",
    obj: portfolioWeb,
  },
  {
    name: "Blog like pro",
    obj: BlogPro,
  },
  {
    name: "Wix Expert Guilds",
    obj: ExpertGuild,
  },
]

const cardsObj = cardsArr.find(item => item.name === activeState).obj

const DisplayCards = cardsObj.map((card) => 
  <Card 
  key = {card.id}
  image = {card.image}
  text = {card.text}
  />
);

// console.log(center);

  return (
    <div className='App_container'>
      <Header />
      <SubHeader />
      <Title />
      <article className='card_holder'>
       {
        DisplayCards
       }
      </article>
    </div>
  )
}

export default App
