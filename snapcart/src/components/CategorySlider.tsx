'use client'
import { Apple, Baby, Box, ChevronLeft, ChevronRight, Coffee, Cookie, Flame, Heart, Home, Milk, Wheat } from 'lucide-react'
import React, { useEffect, useRef, useState } from 'react'
import { motion } from 'motion/react'
import { useRouter } from 'next/navigation'

function CategorySlider() {
  const router = useRouter()
  const categories = [
    { id: 1, name: "Fruits & Vegetables", icon: Apple, color: "bg-emerald-50 border-emerald-100 text-emerald-700" },
    { id: 2, name: "Dairy & Eggs", icon: Milk, color: "bg-amber-50 border-amber-100 text-amber-700" },
    { id: 3, name: "Rice , Atta & Grains", icon: Wheat, color: "bg-orange-50 border-orange-100 text-orange-700" },
    { id: 4, name: "Snacks & Biscuits", icon: Cookie, color: "bg-pink-50 border-pink-100 text-pink-700" },
    { id: 5, name: "Spices & Masalas", icon: Flame, color: "bg-red-50 border-red-100 text-red-700" },
    { id: 6, name: "Beverages & Drinks", icon: Coffee, color: "bg-sky-50 border-sky-100 text-sky-700" },
    { id: 7, name: "Personal Care", icon: Heart, color: "bg-purple-50 border-purple-100 text-purple-700" },
    { id: 8, name: "Household Essentials", icon: Home, color: "bg-lime-50 border-lime-100 text-lime-700" },
    { id: 9, name: "Instant & Packaged Food", icon: Box, color: "bg-teal-50 border-teal-100 text-teal-700" },
    { id: 10, name: "Baby & Pet Care", icon: Baby, color: "bg-rose-50 border-rose-100 text-rose-700" }
  ]

  const [showRight, setShowRight] = useState(true)
  const [showLeft, setShowLeft] = useState(false)
  const scrollRef = useRef<HTMLDivElement>(null)

  const scroll = (direction: "left" | "right") => {
    if (!scrollRef.current) return
    const scrollAmount = direction === "left" ? -320 : 320
    scrollRef.current.scrollBy({ left: scrollAmount, behavior: "smooth" })
  }

  const checkScroll = () => {
    if (!scrollRef.current) return
    const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current
    setShowLeft(scrollLeft > 4)
    setShowRight(scrollLeft + clientWidth < scrollWidth - 5)
  }

  useEffect(() => {
    const el = scrollRef.current
    if (!el) return
    el.addEventListener("scroll", checkScroll)
    checkScroll()
    window.addEventListener("resize", checkScroll)
    return () => {
      el.removeEventListener("scroll", checkScroll)
      window.removeEventListener("resize", checkScroll)
    }
  }, [])

  return (
    <motion.section
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.45 }}
      className='max-w-7xl mx-auto px-4 md:px-6 mt-10 relative'
    >
      <div className='flex items-end justify-between mb-5'>
        <div>
          <h2 className='text-xl sm:text-2xl font-extrabold text-gray-900 tracking-tight'>Shop by Category</h2>
          <p className='text-xs sm:text-sm text-gray-500 mt-0.5'>Explore fresh essentials curated for your kitchen</p>
        </div>
        <div className='hidden sm:flex items-center gap-2'>
          <button
            type='button'
            aria-label='Scroll left'
            disabled={!showLeft}
            onClick={() => scroll("left")}
            className={`w-9 h-9 rounded-full border flex items-center justify-center transition ${
              showLeft
                ? "bg-white border-gray-200 text-gray-700 hover:bg-green-50 hover:border-green-300 hover:text-green-700 cursor-pointer shadow-xs"
                : "bg-gray-50 border-gray-100 text-gray-300 cursor-not-allowed"
            }`}
          >
            <ChevronLeft className='w-4.5 h-4.5' />
          </button>
          <button
            type='button'
            aria-label='Scroll right'
            disabled={!showRight}
            onClick={() => scroll("right")}
            className={`w-9 h-9 rounded-full border flex items-center justify-center transition ${
              showRight
                ? "bg-white border-gray-200 text-gray-700 hover:bg-green-50 hover:border-green-300 hover:text-green-700 cursor-pointer shadow-xs"
                : "bg-gray-50 border-gray-100 text-gray-300 cursor-not-allowed"
            }`}
          >
            <ChevronRight className='w-4.5 h-4.5' />
          </button>
        </div>
      </div>

      <div className='flex gap-3 sm:gap-4 overflow-x-auto pb-2 scrollbar-hide scroll-smooth' ref={scrollRef}>
        {categories.map((cat) => {
          const Icon = cat.icon
          return (
            <motion.button
              type='button'
              key={cat.id}
              whileHover={{ y: -3 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => router.push(`/?q=${encodeURIComponent(cat.name)}`)}
              className='min-w-[116px] sm:min-w-[136px] flex flex-col items-center gap-2.5 p-3.5 rounded-2xl bg-white border border-gray-100 shadow-xs hover:shadow-md hover:border-green-200 transition-all cursor-pointer group shrink-0'
            >
              <div className={`w-13 h-13 rounded-2xl border flex items-center justify-center transition-transform duration-300 group-hover:scale-105 ${cat.color}`}>
                <Icon className='w-6 h-6' />
              </div>
              <p className='text-center text-xs font-semibold text-gray-700 group-hover:text-green-700 leading-snug line-clamp-2'>
                {cat.name}
              </p>
            </motion.button>
          )
        })}
      </div>
    </motion.section>
  )
}

export default CategorySlider
