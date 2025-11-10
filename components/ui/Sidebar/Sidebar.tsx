'use client'

import { useRouter, usePathname } from 'next/navigation'
import {
  LayoutDashboard,
  FolderPlus,
  UserCheck,
  Package,
  LogOut,
  Tag,
  LucideIcon,
} from 'lucide-react'

interface NavItem {
  path: string
  icon: LucideIcon
  label: string
}

const Sidebar: React.FC = () => {
  const router = useRouter()
  const pathname = usePathname()

  const handleLogout = () => {
    localStorage.removeItem('isAuthenticated')
    router.push('/login')
  }

  const navItems: NavItem[] = [
    { path: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
    { path: '/add-category', icon: FolderPlus, label: 'Add Category' },
    { path: '/product-types', icon: Tag, label: 'Product Types' },
    { path: '/approve-seller', icon: UserCheck, label: 'Approve Seller' },
    { path: '/add-product', icon: Package, label: 'Add Product' },
  ]

  return (
    <div className="w-64 bg-slate-800 min-h-screen p-6 fixed left-0 top-0 z-50 flex flex-col">
      {/* Header */}
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-white">Firefly</h2>
        <p className="text-slate-400 text-sm">Admin Panel</p>
      </div>

      {/* Navigation */}
      <nav className="space-y-2 flex-1">
        {navItems.map((item) => {
          const Icon = item.icon
          const isActive = pathname === item.path

          return (
            <button
              key={item.path}
              onClick={() => router.push(item.path)}
              className={`flex w-full items-center space-x-3 px-4 py-3 rounded-lg transition ${
                isActive
                  ? 'bg-blue-600 text-white'
                  : 'text-slate-300 hover:bg-slate-700 hover:text-white'
              }`}
            >
              <Icon size={20} />
              <span className="font-medium">{item.label}</span>
            </button>
          )
        })}
      </nav>

      {/* Logout */}
      <button
        onClick={handleLogout}
        className="flex items-center space-x-3 px-4 py-3 rounded-lg text-slate-300 hover:bg-slate-700 hover:text-white transition w-full mt-8"
      >
        <LogOut size={20} />
        <span className="font-medium">Logout</span>
      </button>
    </div>
  )
}

export default Sidebar
