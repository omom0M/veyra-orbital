import { Footer } from '../components/Footer'
import { Hero } from '../components/hero/Hero'
import { Faq } from '../features/faq/Faq'
import { EarthSection } from '../features/globe/EarthSection'
import { Journey } from '../features/journey/Journey'
import { Missions } from '../features/missions/Missions'
import { Station } from '../features/station/Station'

export function Home() {
  return (
    <>
      <main id="main">
        <Hero />
        <Journey />
        <EarthSection />
        <Station />
        <Missions />
        <Faq />
      </main>
      <Footer />
    </>
  )
}
