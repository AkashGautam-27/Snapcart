'use client'
import { EyeIcon, EyeOff, Loader2, Lock, Mail, ShoppingBag } from 'lucide-react'
import React, { FormEvent, useState } from 'react'
import { motion } from 'motion/react'
import Image from 'next/image'
import googleImage from "@/src/assets/google.png"
import { signIn } from 'next-auth/react'
import { useRouter } from 'next/navigation'

function Login() {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)
  const router = useRouter()

  const handleLogin = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setLoading(true)
    try {
      await signIn("credentials", {
        email,
        password,
        redirect: false
      })
      router.push("/")
      setLoading(false)
    } catch (error) {
      console.error("Error during login:", error)
      setLoading(false)
    }
  }

  const formValid = email !== "" && password !== ""

  return (
    <div className='min-h-screen flex items-center justify-center bg-[#f8fafc] px-4 py-12'>
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className='w-full max-w-md bg-white rounded-3xl border border-gray-100 shadow-xl shadow-gray-200/50 p-7 sm:p-9'
      >
        <div className='flex flex-col items-center text-center mb-8'>
          <div className='w-12 h-12 rounded-2xl bg-green-600 text-white flex items-center justify-center shadow-md shadow-green-600/20 mb-4'>
            <ShoppingBag className='w-6 h-6' />
          </div>
          <h1 className='text-2xl sm:text-3xl font-extrabold text-gray-900 tracking-tight'>Welcome back</h1>
          <p className='text-sm text-gray-500 mt-1'>
            Sign in to <span className='font-bold text-green-600'>Snapcart</span> for 10-min grocery delivery
          </p>
        </div>

        <form className='flex flex-col gap-4' onSubmit={handleLogin}>
          <div className='relative'>
            <Mail className='absolute left-3.5 top-3.5 text-gray-400 w-4.5 h-4.5' />
            <input
              type="email"
              placeholder='Email address'
              className='w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 text-sm text-gray-900 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-green-500/25 focus:border-green-500 transition'
              onChange={(e) => setEmail(e.target.value)}
              value={email}
            />
          </div>

          <div className='relative'>
            <Lock className='absolute left-3.5 top-3.5 text-gray-400 w-4.5 h-4.5' />
            <input
              type={showPassword ? "text" : "password"}
              placeholder='Password'
              className='w-full pl-10 pr-10 py-3 bg-gray-50 border border-gray-200 text-sm text-gray-900 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-green-500/25 focus:border-green-500 transition'
              onChange={(e) => setPassword(e.target.value)}
              value={password}
            />
            {showPassword ? (
              <EyeOff
                className='cursor-pointer right-3.5 top-3.5 absolute text-gray-400 hover:text-gray-600 w-4.5 h-4.5'
                onClick={() => setShowPassword(false)}
              />
            ) : (
              <EyeIcon
                className='cursor-pointer right-3.5 top-3.5 absolute text-gray-400 hover:text-gray-600 w-4.5 h-4.5'
                onClick={() => setShowPassword(true)}
              />
            )}
          </div>

          <button
            disabled={!formValid || loading}
            className={`w-full py-3.5 rounded-xl font-bold text-sm transition-all shadow-sm inline-flex items-center justify-center gap-2 mt-1 ${
              formValid
                ? "bg-green-600 hover:bg-green-700 text-white shadow-green-600/20 cursor-pointer"
                : "bg-gray-100 text-gray-400 cursor-not-allowed"
            }`}
          >
            {loading ? <Loader2 className='w-4.5 h-4.5 animate-spin' /> : "Sign In"}
          </button>

          <div className='flex items-center gap-3 text-gray-400 text-xs font-medium my-1'>
            <span className='flex-1 h-px bg-gray-200'></span>
            OR
            <span className='flex-1 h-px bg-gray-200'></span>
          </div>

          <button
            type='button'
            className='cursor-pointer w-full py-3 flex items-center justify-center gap-2.5 border border-gray-200 bg-white hover:bg-gray-50 rounded-xl text-sm text-gray-700 font-semibold transition'
            onClick={() => signIn("google", { callbackUrl: "/" })}
          >
            <Image src={googleImage} alt="Google" width={18} height={18} />
            Continue with Google
          </button>
        </form>

        <p className='text-center text-gray-500 text-sm mt-7'>
          Don&apos;t have an account?{' '}
          <button
            type='button'
            onClick={() => router.push("/register")}
            className='text-green-600 font-bold hover:text-green-700 hover:underline cursor-pointer'
          >
            Sign Up
          </button>
        </p>
      </motion.div>
    </div>
  )
}

export default Login
