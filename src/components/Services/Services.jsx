import React from 'react';
import { motion } from "framer-motion";
import vanilla from "../../assets/vanilla.png";
import strawberry from "../../assets/strawberry.png";
import mango from "../../assets/mango.png";

const serviceData = [
    {
        id: 1,
        image: vanilla,
        title: "Vanilla Icecream",
        subtitle: "Classic creamy delight with a smooth, rich flavor."
    },
    {
        id: 2,
        image: strawberry,
        title: "Strawberry Icecream",
        subtitle: "Juicy berry goodness with a creamy twist."
    },
    {
        id: 3,
        image:mango,
        title: "Mango Icecream",
        subtitle: "Refreshing tropical sweetness in every scoop."
    },
]

function Services() {
    return (
        <div className='container my-16 space-y-4 '>
            {/* header section */}
            <div className='text-center max-w-lg mx-auto space-y-2'>
                <motion.h1
                    initial={{ opacity: 0, y: 100 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{
                        type: "spring",
                        stiffness: 150,
                        damping: 10,
                        delay: 0.2
                    }}
                    className='text-3xl font-bold'>
                    Enjoy Your <span className='text-orange-400'>
                        Every Bite
                    </span>
                </motion.h1>
                <motion.p
                    initial={{ opacity: 0, scale: 0.5 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{
                        type: "spring",
                        stiffness: 150,
                        damping: 10,
                        delay: 0.6
                    }}
                    className='text-sm opacity-50'>Ice Cream taste better when you eat it with your family and friends.</motion.p>
            </div>
            {/* card section */}
            <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8'>
                {serviceData.map((service,index) => (
                    <div key={index}>
                        <img src={service.image} alt="" className='max-w-full '/>
                        <div>
                            <h1>{service.title}</h1>
                            <h1>{service.subtitle}</h1>
                        </div>
                    </div>

                ))}
            </div>

        </div>
    )
}

export default Services
