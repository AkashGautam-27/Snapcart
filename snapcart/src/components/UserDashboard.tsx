import React from 'react'
import HeroSection from './HeroSection'
import CategorySlider from './CategorySlider'
import connectDb from '../lib/db'
import { IGrocery } from '../models/grocery.model'
import GroceryCard from './GroceryCard'
import { PackageSearch, Sparkles } from 'lucide-react'

async function UserDashboard({ groceryList }: { groceryList: IGrocery[] }) {
  await connectDb()
  const planeGrocery = JSON.parse(JSON.stringify(groceryList))

  return (
    <>
      <HeroSection />
      <CategorySlider />

      <section id='grocery-items' className='max-w-7xl mx-auto px-4 md:px-6 mt-12 scroll-mt-24'>
        <div className='flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-6'>
          <div>
            <div className='inline-flex items-center gap-1.5 text-xs font-bold text-green-700 bg-green-50 border border-green-100 px-2.5 py-1 rounded-full mb-2'>
              <Sparkles className='w-3.5 h-3.5' /> Daily Essentials
            </div>
            <h2 className='text-xl sm:text-2xl font-extrabold text-gray-900 tracking-tight'>
              Fresh Groceries For You
            </h2>
          </div>
          <p className='text-xs sm:text-sm font-medium text-gray-500'>
            Showing {planeGrocery.length} {planeGrocery.length === 1 ? 'product' : 'products'}
          </p>
        </div>

        {planeGrocery.length === 0 ? (
          <div className='bg-white rounded-2xl border border-gray-100 py-16 px-6 text-center shadow-xs'>
            <div className='w-14 h-14 rounded-2xl bg-green-50 flex items-center justify-center mx-auto mb-3'>
              <PackageSearch className='w-7 h-7 text-green-600' />
            </div>
            <h3 className='text-base font-bold text-gray-900'>No groceries found</h3>
            <p className='text-sm text-gray-500 mt-1'>Try searching for a different item or category.</p>
          </div>
        ) : (
          <div className='grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3.5 sm:gap-5'>
            {planeGrocery.map((item: any, index: number) => (
              <GroceryCard key={item._id || index} item={item} />
            ))}
          </div>
        )}
      </section>
    </>
  )
}

export default UserDashboard
