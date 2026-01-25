import HeroSection from "../components/home/hero-section"
import Navbar from "../components/home/navbar"
import RecentPosts from "../components/home/recent-posts"

const Home = () => {
  return (
    <div>
        <Navbar/>
        <HeroSection/>
        <RecentPosts/>
    </div>
  )
}

export default Home