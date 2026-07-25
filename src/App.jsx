import Navbar from './components/Navbar';
import Banner from './components/Banner';
import Feature from './components/Feature';
import Workflow from './components/Workflow';
import Pricing from './components/Pricing';
import Testimonial from './components/Testimonial'
import Footer from "./components/Footer"

const App = () => {
  return (
    <div>
      <Navbar/>
      <Banner/>
      <Feature/>
      <Workflow/>
      <Pricing/>
      <Testimonial/>
      <Footer/>
    </div>
  )
}

export default App