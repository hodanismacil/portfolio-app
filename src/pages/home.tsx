
import Footer from "../components/lib/footer"
import HeroSection from "../components/home/hero-section"
import Navbar from "../components/home/navbar"
import RecentPosts from "../components/home/recent-posts"
import Cards from "../components/home/cards"

const Home = () => {
  return (
    <div>
        <Navbar/>
        <HeroSection/>
        <RecentPosts/>
        <Cards />
        <Footer/>
      
        
    </div>
  )
}

export default Home