import { BrowserRouter, Route, Routes } from 'react-router'
import { Nav } from './components/Nav'
import { Home } from './pages/Home'
import { Reserve } from './pages/Reserve'

export default function App() {
  return (
    <BrowserRouter>
      <Nav />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/reserve" element={<Reserve />} />
      </Routes>
    </BrowserRouter>
  )
}
