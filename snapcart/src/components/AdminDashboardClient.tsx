'use client'
import React, { useState } from 'react'
import { motion } from 'motion/react'
import { IndianRupee, Package, TrendingUp, Truck, User } from 'lucide-react'
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'

type propType = {
  earning: {
    today: number,
    sevenDays: number,
    total: number
  },
  stats: {
    title: string;
    value: number;
  }[],
  chartData: {
    day: string;
    orders: number;
  }[]
}

function AdminDashboardClient({ earning, stats, chartData }: propType) {
  const [filter, setFilter] = useState<"today" | "sevenDays" | "total">("total")
  const currentEarning = filter === "today" ? earning.today : filter === "sevenDays" ? earning.sevenDays : earning.total
  const title = filter === "today" ? "Today's Earning" : filter === "sevenDays" ? "Last 7 Days Earning" : "Total Earning"

  return (
    <div className='pt-24 sm:pt-28 max-w-7xl mx-auto px-4 md:px-6 pb-12'>
      <div className='flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8'>
        <div>
          <h1 className='text-2xl sm:text-3xl font-extrabold text-gray-900 tracking-tight'>Admin Dashboard</h1>
          <p className='text-sm text-gray-500 mt-0.5'>Overview of store revenue, orders, and operations</p>
        </div>

        <select
          className='bg-white border border-gray-200 text-gray-800 font-semibold rounded-xl px-4 py-2.5 text-sm shadow-xs focus:ring-2 focus:ring-green-500/30 focus:border-green-500 outline-none transition w-full sm:w-auto cursor-pointer'
          onChange={(e) => setFilter(e.target.value as any)}
          value={filter}
        >
          <option value="total">All Time</option>
          <option value="sevenDays">Last 7 Days</option>
          <option value="today">Today</option>
        </select>
      </div>

      {/* Revenue Hero Banner */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className='rounded-3xl p-6 sm:p-8 mb-8 bg-gradient-to-r from-green-600 to-emerald-700 text-white shadow-lg shadow-green-900/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4'
      >
        <div>
          <div className='inline-flex items-center gap-1.5 text-xs font-semibold bg-white/15 px-3 py-1 rounded-full mb-3'>
            <TrendingUp className='w-3.5 h-3.5' /> Revenue Summary
          </div>
          <h2 className='text-sm sm:text-base font-medium text-green-100'>{title}</h2>
          <p className='text-4xl sm:text-5xl font-extrabold tracking-tight mt-1'>
            ₹{currentEarning.toLocaleString()}
          </p>
        </div>
        <div className='w-14 h-14 rounded-2xl bg-white/15 border border-white/20 flex items-center justify-center shrink-0'>
          <IndianRupee className='w-7 h-7 text-white' />
        </div>
      </motion.div>

      {/* KPI Cards */}
      <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 mb-8'>
        {stats.map((s, i) => {
          const icons = [
            <Package key="p" className='text-green-700 w-5 h-5' />,
            <User key="u" className='text-sky-700 w-5 h-5' />,
            <Truck key="t" className='text-amber-700 w-5 h-5' />,
            <IndianRupee key="r" className='text-emerald-700 w-5 h-5' />
          ]
          const bgClasses = [
            "bg-green-50 border-green-100",
            "bg-sky-50 border-sky-100",
            "bg-amber-50 border-amber-100",
            "bg-emerald-50 border-emerald-100"
          ]
          return (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.06, duration: 0.35 }}
              className='bg-white border border-gray-100 shadow-xs hover:shadow-md rounded-2xl p-5 flex items-center gap-4 transition-all'
            >
              <div className={`w-12 h-12 rounded-xl border flex items-center justify-center shrink-0 ${bgClasses[i] || bgClasses[0]}`}>
                {icons[i]}
              </div>
              <div className='min-w-0'>
                <p className='text-gray-500 text-xs font-semibold uppercase tracking-wider truncate'>{s.title}</p>
                <p className='text-2xl font-extrabold text-gray-900 mt-0.5'>{s.value}</p>
              </div>
            </motion.div>
          )
        })}
      </div>

      {/* Orders Bar Chart */}
      <div className='bg-white border border-gray-100 rounded-2xl shadow-xs p-5 sm:p-6'>
        <div className='flex items-center justify-between mb-6'>
          <div>
            <h2 className='text-base sm:text-lg font-extrabold text-gray-900'>Orders Overview</h2>
            <p className='text-xs text-gray-500 mt-0.5'>Daily order volume for the last 7 days</p>
          </div>
        </div>
        <ResponsiveContainer width="100%" height={360}>
          <BarChart data={chartData}>
            <CartesianGrid stroke="#f1f5f9" strokeDasharray="4 4" vertical={false} />
            <XAxis dataKey="day" tick={{ fill: '#64748b', fontSize: 12 }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fill: '#64748b', fontSize: 12 }} axisLine={false} tickLine={false} allowDecimals={false} />
            <Tooltip
              cursor={{ fill: '#f0fdf4' }}
              contentStyle={{ borderRadius: '12px', border: '1px solid #e2e8f0', boxShadow: '0 4px 12px rgba(0,0,0,0.06)' }}
            />
            <Bar dataKey="orders" fill="#16a34a" radius={[8, 8, 0, 0]} maxBarSize={48} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}

export default AdminDashboardClient
