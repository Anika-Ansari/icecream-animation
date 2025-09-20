import React from 'react';
import bgImage from "../../assets/bg.jpg"
import image_1 from "../../assets/center.png"
import Navbar from '../Navbar/Navbar.jsx';
import { motion } from "framer-motion"


const Image = {
  backgroundImage: `url(${bgImage})`,
  backgroundSize: "cover",
  backgroundPosition: "center",
  backgroundRepeat: "no-repeat",
}

function Hero() {
  return (
    <div>
      <main style={Image}>
        <section className=' relative min-h-[750px] w-full'>
          <div className="container pl-10">
            {/* Navbar Section */}
            <Navbar />
            {/* Hero Section */}
            <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 place-items-center min-h-[850px]'>
              {/* text content section */}
              <div className='text-amber-50 mt-[100px] md:mt-0 p-4 space-y-28'>
                <motion.h1
                  initial={{ opacity: 0, y: -100 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    type: "spring",
                    stiffness: "100",
                    damping: "10",
                    delay: 0.8
                  }}
                  className='text-7xl font-bold leading-tight ml-14'>Flavor Burst</motion.h1>
                <motion.div
                  initial={{ opacity: 0, y: -100 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    type: "spring",
                    stiffness: 100,
                    damping: 10,
                    delay: 0.8
                  }}
                  className='relative '>
                  <div className='relative z-10 space-y-4'>
                    <h1 className='text-2xl'>Experience the Flavor of Happiness</h1>
                    <h1 className='text-sm opacity-55 leading-loose'>Lorem ipsum dolor, sit amet consectetur adipisicing elit.
                      Praesentium impedit libero quia quibusdam, dolore laborum
                      nam nobis, illum consequatur quam necessitatibus.</h1>
                  </div>
                  <div className='absolute -top-6 -left-10 w-[250px] h-[180px] bg-gray-700/25'>

                  </div>
                </motion.div>
              </div>
              {/* Hero Image section */}
              <div className='relative'>
                <motion.img
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{
                    type: "spring",
                    stiffness: 100,
                    damping: 10,
                    delay: 0.8
                  }}
                  src={image_1} alt="" className='relative z-40 h-[600px] md:h[700px] img-shadow' />
              </div>
              {/* third div section */}
              <div className="text-amber-50 mt-[100px] md:mt-0 p-4 space-y-28">
                <h1 className="opacity-0 text-7xl font-bold leading-tight ml-14">
                  Flavor Burst
                </h1>
                < motion.div
                  initial={{ opacity: 0, y: -100 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    type: "spring",
                    stiffness: "100",
                    damping: "10",
                    delay: 0.4
                  }}
                  className="relative">
                  <div className="relative z-10 space-y-4">
                    <h1 className="text-2xl">One Scoop. Endless Delight</h1>
                    <h1 className="text-sm opacity-55 leading-loose">
                      Lorem ipsum dolor, sit amet consectetur adipisicing elit.
                      Praesentium impedit libero dolore laborum
                      nam nobis, illum consequatur quam necessitatibus.
                    </h1>
                  </div>
                  <div className="absolute -top-6 -right-10 w-[250px] h-[180px] bg-gray-700/25"></div>
                </motion.div>
              </div>
            </div>
          </div>
          {/* slider menu section */}
          <div className='absolute top-0 right-0 w-[140px] 
          h-full bg-gradient-to-b from-primary'>
            <div>
              <div></div>
            </div>
          </div>
        </section>
      </main>
    </div >
  )
}

export default Hero;
