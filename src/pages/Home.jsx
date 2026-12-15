import Navbar from '../components/Navbar.jsx'
import Hero from '../components/Hero.jsx'
import EventList from '../components/EventList.jsx'
import Footer from '../components/Footer.jsx'
import InterestSelector from '../components/InterestSelector.jsx'
import RecommendedEvents from '../components/RecommendedEvents.jsx'
import TrendingEvents from '../components/TrendingEvents.jsx'
import RecentlyViewedEvents from '../components/RecentlyViewedEvents.jsx'
import EventCalendar from '../components/EventCalendar.jsx'

export default function Home() {
  return <div id="top" className="home-page"><Navbar/><main><Hero/><InterestSelector/><RecommendedEvents/><TrendingEvents/><RecentlyViewedEvents/><EventCalendar/><EventList/></main><Footer/></div>
}
