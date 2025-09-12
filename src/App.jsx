import { useState } from 'react'
import './App.css'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Projects from './components/Projects'
import Experience from './components/Experience'
import Contact from './components/Contact'
import SocialIcons from './components/SocialIcons'
import { LanguageProvider } from "./context/LanguageContext";
import { LoaderProvider } from "./context/LoaderContext";

function App() {
  return (
    <LanguageProvider>
      <LoaderProvider>
        <div className="app">
          <Navbar />
          <main>
            <Hero />
            <About />
            <Projects />
            <Experience />
            <Contact />
          </main>
          <SocialIcons />
        </div>
      </LoaderProvider>
    </LanguageProvider>
  )
}

export default App
