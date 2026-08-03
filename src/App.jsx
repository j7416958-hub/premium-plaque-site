import React from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Layout from './Layout.jsx'
import Home from './pages/Home.jsx'
import WhyItWorks from './pages/WhyItWorks.jsx'
import SetupGuide from './pages/SetupGuide.jsx'
import Contact from './pages/Contact.jsx'
export default function App() {
  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/why-it-works" element={<WhyItWorks />} />
          <Route path="/setup-guide" element={<SetupGuide />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  )
}
