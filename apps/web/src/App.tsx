import { BrowserRouter, Route, Routes } from 'react-router'
import { Nav } from './components/Nav'
import { ScrollManager } from './components/ScrollManager'
import { Home } from './pages/Home'
import { Reserve } from './pages/Reserve'

export default function App() {
  return (
    <BrowserRouter>
      <ScrollManager />
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60] focus:rounded-full focus:bg-ink focus:px-5 focus:py-2 focus:text-xs focus:tracking-[0.14em] focus:text-space focus:uppercase"
      >
        Skip to content
      </a>
      <Nav />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/reserve" element={<Reserve />} />
      </Routes>
    </BrowserRouter>
  )
}
