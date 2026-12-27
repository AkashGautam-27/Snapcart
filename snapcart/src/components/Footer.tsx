'use client'
import React from 'react'
import { motion } from 'motion/react'
import Link from 'next/link'
import { Mail, MapPin, Phone, ShoppingBag } from 'lucide-react'
import { FaFacebook, FaTwitter, FaWhatsapp } from 'react-icons/fa'
import { FaInstagram } from 'react-icons/fa6'

function Footer() {
  return (
    <motion.footer
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      viewport={{ once: true, amount: 0.2 }}
      className='bg-gray-950 text-gray-300 mt-16 border-t border-gray-800'
    >
      <div className='max-w-7xl mx-auto px-4 md:px-6 py-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 border-b border-gray-800'>
        <div className='lg:col-span-2'>
          <Link href="/" className='inline-flex items-center gap-2.5 mb-4'>
            <div className='w-9 h-9 rounded-xl bg-green-600 text-white flex items-center justify-center'>
              <ShoppingBag className='w-5 h-5' />
            </div>
            <span className='text-xl font-extrabold text-white tracking-tight'>
              Snap<span className='text-green-500'>cart</span>
            </span>
          </Link>
          <p className='text-sm text-gray-400 leading-relaxed max-w-md'>
            Your trusted hyperlocal online grocery store delivering farm-fresh produce, dairy, and daily essentials to your doorstep in minutes. Shop smart, eat fresh, and save every day.
          </p>
          <div className='flex gap-3 mt-5'>
            <Link href="https://facebook.com" target="_blank" className='w-9 h-9 rounded-lg bg-gray-900 border border-gray-800 flex items-center justify-center hover:bg-green-600 hover:border-green-600 hover:text-white transition-colors'>
              <FaFacebook className='w-4 h-4' />
            </Link>
            <Link href="https://instagram.com" target="_blank" className='w-9 h-9 rounded-lg bg-gray-900 border border-gray-800 flex items-center justify-center hover:bg-green-600 hover:border-green-600 hover:text-white transition-colors'>
              <FaInstagram className='w-4 h-4' />
            </Link>
            <Link href="https://twitter.com" target="_blank" className='w-9 h-9 rounded-lg bg-gray-900 border border-gray-800 flex items-center justify-center hover:bg-green-600 hover:border-green-600 hover:text-white transition-colors'>
              <FaTwitter className='w-4 h-4' />
            </Link>
            <Link href="https://wa.me/916263331073" target="_blank" className='w-9 h-9 rounded-lg bg-gray-900 border border-gray-800 flex items-center justify-center hover:bg-green-600 hover:border-green-600 hover:text-white transition-colors'>
              <FaWhatsapp className='w-4 h-4' />
            </Link>
          </div>
        </div>

        <div>
          <h3 className='text-sm font-bold text-white uppercase tracking-wider mb-4'>Quick Links</h3>
          <ul className='space-y-2.5 text-sm text-gray-400'>
            <li><Link className='hover:text-green-400 transition-colors' href="/">Home</Link></li>
            <li><Link className='hover:text-green-400 transition-colors' href="/user/cart">Shopping Cart</Link></li>
            <li><Link className='hover:text-green-400 transition-colors' href="/user/my-orders">My Orders</Link></li>
            <li><Link className='hover:text-green-400 transition-colors' href="/user/checkout">Checkout</Link></li>
          </ul>
        </div>

        <div>
          <h3 className='text-sm font-bold text-white uppercase tracking-wider mb-4'>Contact Us</h3>
          <ul className='space-y-3 text-sm text-gray-400'>
            <li className='flex items-center gap-2.5'>
              <MapPin size={16} className='text-green-500 shrink-0' /> Satna, India
            </li>
            <li className='flex items-center gap-2.5'>
              <Phone size={16} className='text-green-500 shrink-0' /> +91 0000000000
            </li>
            <li className='flex items-center gap-2.5'>
              <Mail size={16} className='text-green-500 shrink-0' /> support@snapcart.in
            </li>
          </ul>
        </div>
      </div>

      <div className='max-w-7xl mx-auto px-4 md:px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-gray-500'>
        <p>&copy; {new Date().getFullYear()} <span className='font-semibold text-gray-300'>Snapcart</span>. All rights reserved.</p>
        <p>Fresh groceries delivered in minutes.</p>
      </div>
    </motion.footer>
  )
}

export default Footer
