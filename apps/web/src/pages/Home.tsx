import { Footer } from '../components/Footer'
import { Hero } from '../components/hero/Hero'
import { Faq } from '../features/faq/Faq'
import { Journey } from '../features/journey/Journey'
import { Missions } from '../features/missions/Missions'
import { Station } from '../features/station/Station'

export function Home() {
  return (
    <>
      <main>
        <Hero />
        <Journey />
        <Station />
        <Missions />
        <Faq />
      </main>
      <Footer />
    </>
  )
}
