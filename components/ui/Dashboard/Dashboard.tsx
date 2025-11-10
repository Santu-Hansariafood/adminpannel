'use client'

import { motion } from 'framer-motion'
import { Package, Users, ShoppingBag, TrendingUp, LucideIcon } from 'lucide-react'
import Sidebar from '@/components/ui/Sidebar/Sidebar'

interface StatItem {
  title: string
  value: string
  icon: LucideIcon
  color: string
}

interface ActivityItem {
  action: string
  time: string
}

const Dashboard: React.FC = () => {
  const stats: StatItem[] = [
    { title: 'Total Categories', value: '24', icon: Package, color: 'bg-blue-500' },
    { title: 'Pending Sellers', value: '12', icon: Users, color: 'bg-orange-500' },
    { title: 'Total Products', value: '156', icon: ShoppingBag, color: 'bg-green-500' },
    { title: 'Active Sellers', value: '45', icon: TrendingUp, color: 'bg-purple-500' },
  ]

  const activities: ActivityItem[] = [
    { action: 'New seller registration', time: '2 hours ago' },
    { action: 'Product added to Electronics', time: '4 hours ago' },
    { action: 'Seller approved', time: '6 hours ago' },
    { action: 'New category created', time: '1 day ago' },
  ]

  return (
    <div className="flex min-h-screen bg-slate-50">
      <Sidebar />
      <div className="flex-1 p-8">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h1 className="text-3xl font-bold text-slate-800 mb-2">Dashboard</h1>
            <p className="text-slate-600 mb-8">Welcome to Firefly Admin Panel</p>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              {stats.map((stat, index) => {
                const Icon = stat.icon
                return (
                  <motion.div
                    key={stat.title}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    className="bg-white rounded-xl shadow-sm p-6 hover:shadow-md transition"
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-slate-600 text-sm mb-1">{stat.title}</p>
                        <p className="text-3xl font-bold text-slate-800">{stat.value}</p>
                      </div>
                      <div className={`${stat.color} p-3 rounded-lg`}>
                        <Icon className="text-white" size={24} />
                      </div>
                    </div>
                  </motion.div>
                )
              })}
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.4 }}
                className="bg-white rounded-xl shadow-sm p-6"
              >
                <h2 className="text-xl font-semibold text-slate-800 mb-4">Recent Activities</h2>
                <div className="space-y-4">
                  {activities.map((activity, index) => (
                    <div
                      key={index}
                      className="flex justify-between items-center py-3 border-b border-slate-100 last:border-0"
                    >
                      <p className="text-slate-700">{activity.action}</p>
                      <span className="text-sm text-slate-500">{activity.time}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.5 }}
                className="bg-white rounded-xl shadow-sm p-6"
              >
                <h2 className="text-xl font-semibold text-slate-800 mb-4">Quick Actions</h2>
                <div className="space-y-3">
                  <button className="w-full bg-blue-50 text-blue-600 py-3 rounded-lg font-medium hover:bg-blue-100 transition">
                    Add New Category
                  </button>
                  <button className="w-full bg-green-50 text-green-600 py-3 rounded-lg font-medium hover:bg-green-100 transition">
                    Add New Product
                  </button>
                  <button className="w-full bg-orange-50 text-orange-600 py-3 rounded-lg font-medium hover:bg-orange-100 transition">
                    Review Pending Sellers
                  </button>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  )
}

export default Dashboard
