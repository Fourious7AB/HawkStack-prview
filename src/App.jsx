import Navbar from './Components/Navbar'
import FirstPage from './Components/FirstPage.jsx'
import CTAFooter from './Components/CtaFooter.jsx'
import ServicesSection from './Components/ServiceSection.jsx'
import ApproachSection from './Components/ApproachSection.jsx'
import Explore from './Components/Explore.jsx'

function App() {
  return (
    <>
      <div className=' bg-black'>
        <Navbar />
        <FirstPage />
        <ServicesSection/>
        <ApproachSection/>
        <Explore/>
        <CTAFooter/>
      </div>
    </>
  )
}

export default App
