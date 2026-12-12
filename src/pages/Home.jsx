import Navbar from '../components/Navbar.jsx'
import Hero from '../components/Hero.jsx'
import EventList from '../components/EventList.jsx'
import Footer from '../components/Footer.jsx'

export default function Home() {
  return <div id="top" className="home-page"><Navbar/><main><Hero/><EventList/></main><Footer/></div>
}