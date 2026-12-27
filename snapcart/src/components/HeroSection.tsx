'use client'
import { ArrowRight, Leaf, ShieldCheck, Smartphone, Truck, Zap } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import Image from 'next/image'
import React, { useEffect, useState } from 'react'

function HeroSection() {
  const slides = [
    {
      id: 1,
      badge: "Fresh Picks Daily",
      icon: <Leaf className='w-4 h-4 text-green-300' />,
      title: "Fresh Organic Groceries",
      subtitle: "Farm-fresh fruits, crisp vegetables, and daily essentials delivered straight to your doorstep.",
      btnText: "Shop Now",
      bg: "https://images.unsplash.com/photo-1542838132-92c53300491e?w=1400&auto=format&fit=crop&q=80"
    },
    {
      id: 2,
      badge: "Express 10-Min Delivery",
      icon: <Truck className='w-4 h-4 text-yellow-300' />,
      title: "Fast & Reliable Delivery",
      subtitle: "Order in seconds and track your delivery partner live on the map all the way home.",
      btnText: "Order Now",
      bg: "https://images.unsplash.com/photo-1617347454431-f49d7ff5c3b1?w=1400&auto=format&fit=crop&q=80"
    },
    {
      id: 3,
      badge: "Easy Online Shopping",
      icon: <Smartphone className='w-4 h-4 text-sky-300' />,
      title: "Shop Anytime, Anywhere",
      subtitle: "Everyday low prices, curated categories, and seamless OTP-verified doorstep delivery.",
      btnText: "Get Started",
      bg: "https://media.istockphoto.com/id/1425139113/photo/purchasing-goods-with-smartphone-at-grocery-store.webp?a=1&b=1&s=612x612&w=0&k=20&c=kQHbQJ-PmXBgxDv8o9aihr8qAPqnDc3IvVYrex2aX5o="
    },
  ]

  const [current, setCurrent] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length)
    }, 4500)
    return () => clearInterval(timer)
  }, [slides.length])

  const scrollToProducts = () => {
    const el = document.getElementById("grocery-items")
    if (el) el.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <section className='max-w-7xl mx-auto px-4 md:px-6 pt-22 sm:pt-24'>
      <div className='relative w-full h-[360px] sm:h-[420px] md:h-[460px] rounded-2xl sm:rounded-3xl overflow-hidden shadow-lg shadow-gray-200/70 bg-green-950'>
        <AnimatePresence mode='wait'>
          <motion.div
            key={current}
            initial={{ opacity: 0, scale: 1.03 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6 }}
            className='absolute inset-0'
          >
            <Image
              src={slides[current].bg}
              alt={slides[current].title}
              fill
              priority
              className='object-cover'
            />
            <div className='absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-black/20' />
          </motion.div>
        </AnimatePresence>

        <div className='relative z-10 h-full flex flex-col justify-center px-6 sm:px-10 md:px-14 max-w-2xl text-white'>
          <AnimatePresence mode='wait'>
            <motion.div
              key={current}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.35 }}
              className='flex flex-col items-start gap-4'
            >
              <span className='inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/15 backdrop-blur-md border border-white/20 text-xs font-semibold tracking-wide text-white'>
                {slides[current].icon}
                {slides[current].badge}
              </span>
              <h1 className='text-3xl sm:text-4xl md:text-5xl font-extrabold leading-tight tracking-tight drop-shadow-sm'>
                {slides[current].title}
              </h1>
              <p className='text-sm sm:text-base md:text-lg text-gray-200 leading-relaxed max-w-lg'>
                {slides[current].subtitle}
              </p>
              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                onClick={scrollToProducts}
                className='mt-1 bg-green-500 hover:bg-green-400 text-white px-6 py-3 rounded-xl font-bold text-sm shadow-lg shadow-green-900/30 transition-colors inline-flex items-center gap-2 cursor-pointer'
              >
                {slides[current].btnText}
                <ArrowRight className='w-4 h-4' />
              </motion.button>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Slide Indicators */}
        <div className='absolute bottom-5 left-6 sm:left-10 md:left-14 z-10 flex items-center gap-2'>
          {slides.map((_, index) => (
            <button
              key={index}
              type='button'
              aria-label={`Go to slide ${index + 1}`}
              onClick={() => setCurrent(index)}
              className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                index === current ? "bg-green-400 w-8" : "bg-white/50 hover:bg-white/80 w-2"
              }`}
            />
          ))}
        </div>
      </div>

      {/* Trust Strip */}
      <div className='grid grid-cols-1 sm:grid-cols-3 gap-3 mt-4'>
        <div className='flex items-center gap-3 bg-white border border-gray-100 rounded-xl px-4 py-3 shadow-xs'>
          <div className='w-9 h-9 rounded-lg bg-green-50 flex items-center justify-center shrink-0'>
            <Zap className='w-4.5 h-4.5 text-green-600' />
          </div>
          <div>
            <p className='text-sm font-bold text-gray-900'>10-Min Express Delivery</p>
            <p className='text-xs text-gray-500'>Freshness delivered super fast</p>
          </div>
        </div>
        <div className='flex items-center gap-3 bg-white border border-gray-100 rounded-xl px-4 py-3 shadow-xs'>
          <div className='w-9 h-9 rounded-lg bg-green-50 flex items-center justify-center shrink-0'>
            <Leaf className='w-4.5 h-4.5 text-green-600' />
          </div>
          <div>
            <p className='text-sm font-bold text-gray-900'>100% Farm Fresh</p>
            <p className='text-xs text-gray-500'>Handpicked daily essentials</p>
          </div>
        </div>
        <div className='flex items-center gap-3 bg-white border border-gray-100 rounded-xl px-4 py-3 shadow-xs'>
          <div className='w-9 h-9 rounded-lg bg-green-50 flex items-center justify-center shrink-0'>
            <ShieldCheck className='w-4.5 h-4.5 text-green-600' />
          </div>
          <div>
            <p className='text-sm font-bold text-gray-900'>OTP Verified Handover</p>
            <p className='text-xs text-gray-500'>Safe, tracked doorstep drop</p>
          </div>
        </div>
      </div>
    </section>
  )
}

export default HeroSection
