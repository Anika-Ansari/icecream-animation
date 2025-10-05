import React from 'react'
import { IoMdMenu } from "react-icons/io";
import { motion } from "framer-motion"

function Navbar({sidebar , setSidebar}) {
    return (
        <nav className='absolute top-0 left-0 w-full pt-10 p-10 text-white z-40'>
            <div className="container">
                <div className='flex justify-between items-center'>
                    {/* logo section */}
                    <motion.h1
                        initial={{ opacity: 0, y: -100 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{
                            type: "spring",
                            stiffness: 100,
                            damping: 10,
                            delay: 0.2
                        }}
                        className='text-2xl font-semibold  '>
                        <span className='text-amber-500'>ChOCO </span> BLISS.</motion.h1>
                    {/* Hamburger menu section */}
                    <motion.div
                        initial={{ opacity: 0, y: -100 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{
                            type: "spring",
                            stiffness: 100,
                            damping: 10,
                            delay: 0.2
                        }}
                        onClick={()=> setSidebar(!sidebar)}
                    ><IoMdMenu className='cursor-pointer text-3xl' /></motion.div>
            </div>
        </div>
        </nav >
    )
}

export default Navbar;
