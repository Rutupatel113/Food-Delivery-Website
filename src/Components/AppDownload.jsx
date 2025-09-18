import React from 'react'
import { assets } from '../assets/assets'

const AppDownload = () => {
  return (
    <div className="pb-12 pt-8 md:pb-20 md:pt-12 lg:pb-30 lg:pt-15" id="App-download">
      
      {/* Title */}
      <div className="text-center">
        <p className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold leading-snug">
          For Better Experience Download <br className="hidden sm:block" /> Tomato App
        </p>
      </div>

      {/* App Buttons */}
      <div className="flex flex-col sm:flex-row items-center justify-center gap-6 sm:gap-10 pt-8 sm:pt-10">
        <img 
          src={assets.play_store} 
          alt="Play Store" 
          className="cursor-pointer w-40 sm:w-44 md:w-48 lg:w-56"
        />
        <img 
          src={assets.app_store} 
          alt="App Store" 
          className="cursor-pointer w-40 sm:w-44 md:w-48 lg:w-56"
        />
      </div>
    </div>
  )
}

export default AppDownload
