import { BrowserRouter, Routes, Route } from "react-router-dom"
import Navbar from "./components/Navbar"
import Home from "./pages/Home"
import Summary from "./pages/Summary"
import Footer from "./components/Footer"

export default function App() {

  return (

    <BrowserRouter>

      <Navbar />

      <Routes>

        <Route path="/" element={<Home />} />

        <Route path="/summary/:id" element={<Summary />} />

      </Routes>

      <Footer />

    </BrowserRouter>

  )

}