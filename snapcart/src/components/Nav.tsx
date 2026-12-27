'use client'
import { Boxes, ClipboardCheck, LogOut, MapPin, Menu, Package, PlusCircle, Search, ShoppingBag, ShoppingCartIcon, User, X, Zap } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import React, { FormEvent, useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react';
import { signOut } from 'next-auth/react';
import { createPortal } from 'react-dom';
import { useSelector } from 'react-redux';
import { RootState } from '../redux/store';
import { useRouter } from 'next/navigation';

interface IUser {
  _id?: string;
  name: string;
  email: string;
  password?: string;
  mobile?: string;
  role: "user" | "admin" | "deliveryBoy";
  image?: string;
}

function Nav({ user }: { user: IUser }) {
  const [open, setOpen] = useState(false);
  const profileDropDown = useRef<HTMLDivElement>(null);
  const [searchBarOpen, setSearchBarOpen] = useState(false);
  const { cartData, finalTotal } = useSelector((state: RootState) => state.cart)
  const [menuOpen, setMenuOpen] = useState(false)
  const [search, setSearch] = useState("")
  const router = useRouter()

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (profileDropDown.current && !profileDropDown.current.contains(e.target as Node)) {
        setOpen(false)
      }
    }
    document.addEventListener("mousedown", handleClickOutside)
    return () => document.removeEventListener("mousedown", handleClickOutside)
  }, [])

  const sideBar = menuOpen ? createPortal(
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className='fixed inset-0 bg-black/40 backdrop-blur-[2px] z-[9998]'
        onClick={() => setMenuOpen(false)}
      />
      <motion.div
        initial={{ opacity: 0, x: -280 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ type: "spring", stiffness: 260, damping: 28 }}
        exit={{ opacity: 0, x: -280 }}
        className='fixed top-0 left-0 h-full w-[78%] max-w-xs z-[9999] bg-white border-r border-gray-200 shadow-2xl flex flex-col p-6 text-gray-900'
      >
        <div className='flex justify-between items-center pb-4 border-b border-gray-100'>
          <div className='flex items-center gap-2'>
            <div className='w-9 h-9 rounded-xl bg-green-600 text-white flex items-center justify-center shadow-sm'>
              <ShoppingBag className='w-5 h-5' />
            </div>
            <div>
              <h1 className='font-extrabold text-lg tracking-tight text-gray-900'>Admin Panel</h1>
              <p className='text-[11px] font-medium text-green-600'>Snapcart Store</p>
            </div>
          </div>
          <button
            className='p-2 rounded-full text-gray-500 hover:bg-gray-100 hover:text-gray-800 transition cursor-pointer'
            onClick={() => setMenuOpen(false)}
            aria-label='Close menu'
          >
            <X className='w-5 h-5' />
          </button>
        </div>

        <div className='flex items-center gap-3 p-3 mt-4 rounded-xl bg-green-50/70 border border-green-100'>
          <div className='relative w-11 h-11 rounded-full overflow-hidden border-2 border-white shadow-sm bg-green-100 flex items-center justify-center shrink-0'>
            {user.image ? <Image src={user.image} alt={user.name} fill className='object-cover' /> : <User className='w-5 h-5 text-green-700' />}
          </div>
          <div className='min-w-0'>
            <h2 className='text-sm font-bold text-gray-900 truncate'>{user.name}</h2>
            <p className='text-xs text-green-700 font-medium capitalize'>{user.role}</p>
          </div>
        </div>

        <div className='flex flex-col gap-1.5 font-medium mt-6'>
          <Link
            href={"/admin/add-grocery"}
            onClick={() => setMenuOpen(false)}
            className='flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm text-gray-700 hover:bg-green-50 hover:text-green-700 transition-colors'
          >
            <PlusCircle className='w-4 h-4 text-green-600' /> Add Grocery
          </Link>
          <Link
            href={"/admin/view-grocery"}
            onClick={() => setMenuOpen(false)}
            className='flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm text-gray-700 hover:bg-green-50 hover:text-green-700 transition-colors'
          >
            <Boxes className='w-4 h-4 text-green-600' /> View Grocery
          </Link>
          <Link
            href={"/admin/manage-orders"}
            onClick={() => setMenuOpen(false)}
            className='flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm text-gray-700 hover:bg-green-50 hover:text-green-700 transition-colors'
          >
            <ClipboardCheck className='w-4 h-4 text-green-600' /> Manage Orders
          </Link>
        </div>

        <div className='mt-auto pt-4 border-t border-gray-100'>
          <button
            className='w-full cursor-pointer flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-semibold text-red-600 hover:bg-red-50 transition-colors'
            onClick={async () => await signOut({ callbackUrl: "/" })}
          >
            <LogOut className='w-4 h-4' /> Log Out
          </button>
        </div>
      </motion.div>
    </AnimatePresence>,
    document.body
  ) : null

  const handleSearch = (e: FormEvent) => {
    e.preventDefault()
    const query = search.trim()
    if (!query) {
      return router.push("/")
    }
    router.push(`/?q=${encodeURIComponent(query)}`)
    setSearch("")
    setSearchBarOpen(false)
  }

  return (
    <motion.header
      initial={{ opacity: 0, y: -12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className='fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-md border-b border-gray-200/80 shadow-[0_1px_12px_rgba(0,0,0,0.04)]'
    >
      <div className='max-w-7xl mx-auto h-18 sm:h-20 px-4 md:px-6 flex items-center justify-between gap-3 md:gap-6'>
        {/* Brand + Delivery Badge */}
        <div className='flex items-center gap-4 shrink-0'>
          <Link href={"/"} className='flex items-center gap-2.5 group'>
            <div className='w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-green-600 text-white flex items-center justify-center shadow-sm shadow-green-600/20 group-hover:bg-green-700 transition-colors'>
              <ShoppingBag className='w-5 h-5' />
            </div>
            <div className='leading-tight'>
              <span className='block text-lg sm:text-xl font-extrabold tracking-tight text-gray-900'>
                Snap<span className='text-green-600'>cart</span>
              </span>
              <span className='hidden sm:flex items-center gap-1 text-[11px] font-semibold text-green-700'>
                <Zap className='w-3 h-3 fill-green-600 text-green-600' /> 10 min delivery
              </span>
            </div>
          </Link>

          {user.role === "user" && (
            <Link
              href="/user/checkout"
              className='hidden lg:flex items-center gap-2 pl-4 border-l border-gray-200 text-left hover:opacity-80 transition'
            >
              <div className='w-8 h-8 rounded-full bg-green-50 flex items-center justify-center'>
                <MapPin className='w-4 h-4 text-green-600' />
              </div>
              <div className='leading-tight'>
                <p className='text-[11px] font-bold text-gray-900'>Delivering to you</p>
                <p className='text-xs text-gray-500 max-w-[140px] truncate'>Select address</p>
              </div>
            </Link>
          )}
        </div>

        {/* Desktop Search Bar */}
        {user.role === "user" && (
          <form
            onSubmit={handleSearch}
            className='hidden md:flex items-center flex-1 max-w-xl bg-gray-50 hover:bg-gray-100/80 focus-within:bg-white focus-within:ring-2 focus-within:ring-green-500/30 focus-within:border-green-500 border border-gray-200 rounded-xl px-3.5 py-2.5 transition-all'
          >
            <Search className='text-gray-400 mr-2.5 w-4.5 h-4.5 shrink-0' />
            <input
              type="text"
              placeholder='Search "milk", "vegetables", "snacks"...'
              className='placeholder:text-gray-400 focus:outline-none text-sm text-gray-800 w-full bg-transparent'
              onChange={(e) => setSearch(e.target.value)}
              value={search}
            />
            {search && (
              <button
                type='button'
                onClick={() => setSearch("")}
                className='text-gray-400 hover:text-gray-600 p-0.5'
              >
                <X className='w-4 h-4' />
              </button>
            )}
          </form>
        )}

        {/* Right Actions */}
        <div className='flex items-center gap-2 sm:gap-3 shrink-0'>
          {user.role === "user" && (
            <>
              <button
                type='button'
                aria-label='Search groceries'
                className='flex md:hidden items-center justify-center bg-gray-50 border border-gray-200 hover:bg-green-50 hover:border-green-200 transition w-10 h-10 rounded-xl'
                onClick={() => setSearchBarOpen((prev) => !prev)}
              >
                <Search className='text-gray-700 w-5 h-5' />
              </button>

              <Link
                href="/user/cart"
                className='relative flex items-center gap-2.5 bg-green-600 hover:bg-green-700 text-white px-3 sm:px-4 h-10 sm:h-11 rounded-xl font-semibold text-sm shadow-sm shadow-green-600/20 transition-all active:scale-[0.98]'
              >
                <ShoppingCartIcon className='w-4.5 h-4.5' />
                <div className='hidden sm:flex flex-col leading-none text-left'>
                  <span className='text-[11px] text-green-100 font-medium'>
                    {cartData.length} {cartData.length === 1 ? 'item' : 'items'}
                  </span>
                  <span className='text-xs font-bold mt-0.5'>
                    {cartData.length > 0 ? `₹${finalTotal}` : 'Cart'}
                  </span>
                </div>
                <span className='sm:hidden absolute -top-1.5 -right-1.5 bg-gray-900 text-white text-[10px] rounded-full h-5 min-w-5 px-1 flex items-center justify-center font-bold border-2 border-white'>
                  {cartData.length}
                </span>
              </Link>
            </>
          )}

          {user.role === "admin" && (
            <>
              <div className='hidden md:flex items-center gap-2'>
                <Link
                  href={"/admin/add-grocery"}
                  className='inline-flex items-center gap-2 bg-green-50 text-green-700 border border-green-200/80 font-semibold text-sm px-3.5 py-2 rounded-xl hover:bg-green-600 hover:text-white hover:border-green-600 transition-all'
                >
                  <PlusCircle className='w-4 h-4' /> Add Grocery
                </Link>
                <Link
                  href={"/admin/view-grocery"}
                  className='inline-flex items-center gap-2 bg-white text-gray-700 border border-gray-200 font-semibold text-sm px-3.5 py-2 rounded-xl hover:bg-green-50 hover:text-green-700 hover:border-green-200 transition-all'
                >
                  <Boxes className='w-4 h-4' /> View Grocery
                </Link>
                <Link
                  href={"/admin/manage-orders"}
                  className='inline-flex items-center gap-2 bg-white text-gray-700 border border-gray-200 font-semibold text-sm px-3.5 py-2 rounded-xl hover:bg-green-50 hover:text-green-700 hover:border-green-200 transition-all'
                >
                  <ClipboardCheck className='w-4 h-4' /> Manage Orders
                </Link>
              </div>
              <button
                type='button'
                aria-label='Open admin menu'
                className='md:hidden bg-gray-50 border border-gray-200 cursor-pointer rounded-xl w-10 h-10 flex items-center justify-center hover:bg-green-50 transition'
                onClick={() => setMenuOpen(prev => !prev)}
              >
                <Menu className='text-gray-700 h-5 w-5' />
              </button>
            </>
          )}

          {/* Profile Dropdown */}
          <div className='relative' ref={profileDropDown}>
            <button
              type='button'
              onClick={() => setOpen(prev => !prev)}
              className='flex items-center gap-2 p-0.5 sm:pr-2.5 rounded-full sm:rounded-xl border border-gray-200 hover:border-green-300 bg-white hover:bg-green-50/40 transition-all cursor-pointer'
            >
              <div className='relative w-9 h-9 rounded-full bg-green-100 flex items-center justify-center overflow-hidden shrink-0'>
                {user.image ? (
                  <Image src={user.image} alt={user.name} fill className='object-cover' />
                ) : (
                  <User className='w-4.5 h-4.5 text-green-700' />
                )}
              </div>
              <span className='hidden lg:block text-sm font-semibold text-gray-800 max-w-[100px] truncate'>
                {user.name?.split(' ')[0]}
              </span>
            </button>

            <AnimatePresence>
              {open && (
                <motion.div
                  initial={{ opacity: 0, y: 8, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ duration: 0.16 }}
                  exit={{ opacity: 0, y: 8, scale: 0.96 }}
                  className='absolute right-0 mt-2.5 w-60 bg-white rounded-2xl z-[999] border border-gray-200 shadow-xl shadow-gray-200/60 p-2'
                >
                  <div className='flex items-center gap-3 p-2.5 mb-1 rounded-xl bg-gray-50'>
                    <div className='w-10 h-10 relative rounded-full bg-green-100 flex items-center justify-center overflow-hidden shrink-0'>
                      {user.image ? <Image src={user.image} alt={user.name} fill className='object-cover' /> : <User className='w-5 h-5 text-green-700' />}
                    </div>
                    <div className='min-w-0'>
                      <div className='font-bold text-sm text-gray-900 truncate'>{user.name}</div>
                      <div className='text-xs text-green-700 font-medium capitalize'>{user.role}</div>
                    </div>
                  </div>

                  {user.role === "user" && (
                    <Link
                      href={"/user/my-orders"}
                      className='flex items-center gap-2.5 px-3 py-2.5 hover:bg-green-50 rounded-xl text-sm text-gray-700 hover:text-green-700 font-medium transition-colors'
                      onClick={() => setOpen(false)}
                    >
                      <Package className='w-4 h-4 text-green-600' />
                      My Orders
                    </Link>
                  )}

                  <button
                    className='flex items-center cursor-pointer gap-2.5 px-3 py-2.5 hover:bg-red-50 rounded-xl text-sm text-red-600 font-medium w-full text-left transition-colors'
                    onClick={() => {
                      setOpen(false)
                      signOut({ callbackUrl: "/login" })
                    }}
                  >
                    <LogOut className='w-4 h-4' />
                    Logout
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* Mobile Search Dropdown */}
      <AnimatePresence>
        {searchBarOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className='md:hidden overflow-hidden border-t border-gray-100 bg-white px-4 py-3'
          >
            <form
              className='flex items-center bg-gray-50 border border-gray-200 focus-within:border-green-500 focus-within:ring-2 focus-within:ring-green-500/20 rounded-xl px-3 py-2.5'
              onSubmit={handleSearch}
            >
              <Search className='text-gray-400 mr-2 w-4.5 h-4.5 shrink-0' />
              <input
                type="text"
                className='w-full outline-none text-sm text-gray-800 bg-transparent placeholder:text-gray-400'
                placeholder='Search groceries...'
                onChange={(e) => setSearch(e.target.value)}
                value={search}
                autoFocus
              />
              <button type='button' onClick={() => setSearchBarOpen(false)} className='p-1 text-gray-400 hover:text-gray-600'>
                <X className='h-4 w-4' />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {sideBar}
    </motion.header>
  )
}

export default Nav
