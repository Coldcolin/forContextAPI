import './Title.css'
import { useContext } from 'react';
import { StateContext } from '../context/Context.jsx';

const Titles = [
  {
    name: "Website Essentials",
    textTile: "Experts share web design tips and simple tutorials to help you build a site that works and looks good.",
    subText: "Learn how to choose a platform, design your pages and set it up for success."
  },
  {
    name: "Domain Name&setup",
    textTile: "Your domain is where your website’s journey begins. Get tips for choosing the right one, registering it",
    subText: "and setting it up so your site runs smoothly from day one."
  },
  {
    name: "Website Inspiration",
    textTile: "See what works and why. Explore real Wix websites by style, industry and purpose to guide your own",
    subText: "design."
  },
  {
    name: "Portfolio Websites",
    textTile: "From scattered projects to standout portfolio.",
    subText: "Learn how to organize and design with purpose—so your work gets noticed and remembered."
  },
  {
    name: "Blog like pro",
    textTile: "Get serious about blogging—learn how to build your blog, keep it fresh and make money from your",
    subText: "content."
  },
  {
    name: "Wix Expert Guilds",
    textTile: "Practical tips, step-by-step advice and insider know-how from Wix experts. Learn how to design, build",
    subText: " and grow your site with guidance you can put into action right away."
  },
  
]

const Title = () => {
  const {activeState } = useContext(StateContext);
  const TitleDisplay = activeState; 
  return (
    <div className='title_container'>
      <h1>{TitleDisplay}</h1>
      <p>
        {Titles.find(item => item.name === TitleDisplay).textTile}
        <br/>
        {Titles.find(item => item.name === TitleDisplay).subText}
      </p>
    </div>
  )
}

export default Title