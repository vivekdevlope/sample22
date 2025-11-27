import React from 'react'
import Header from './_components/Header'
import Hero from './_components/Hero'
import Spline from "@splinetool/react-spline"
import { RevealLinks } from './_components/RevealLinks'

function App() {
  return (
    <main className='h-screen w-screen'>
      <Header/>
      <Spline className='w-full h-full' scene="https://prod.spline.design/FiRla20KSIrhR96S/scene.splinecode" />
      <Hero/>
      
    </main>
  )
}

export default App