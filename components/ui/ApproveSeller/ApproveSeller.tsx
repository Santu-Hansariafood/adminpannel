'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { ChevronLeft, ChevronRight, Check, X, Eye } from 'lucide-react'
import Sidebar from '@/components/ui/Sidebar/Sidebar'
import { sellers } from '@/data/mockData'

interface Product {
  name: string
  price: number
  stock: number
  location: string
  image: string
}

interface Seller {
  id: number
  referenceNo: string
  name: string
  address: string
  gstPan: string
  status: 'Pending' | 'Approved' | 'Rejected'
  notes?: string
  products?: Product[]
}

const ApproveSeller = () => {
  const [currentPage, setCurrentPage] = useState(1)
  const [sellerList, setSellerList] = useState<Seller[]>(() =>
    sellers.map((s) => ({
      ...s,
      products: s.products?.map((p) => ({
        ...p,
        price:
          typeof p.price === 'string'
            ? Number(String(p.price).replace(/[^\d.-]/g, '')) || 0
            : p.price,
        stock:
          typeof p.stock === 'string'
            ? Number(String(p.stock).replace(/[^\d.-]/g, '')) || 0
            : p.stock,
      })),
    }))
  )
  const [selectedSeller, setSelectedSeller] = useState<Seller | null>(null)
  const [showModal, setShowModal] = useState(false)
  const [rejectNotes, setRejectNotes] = useState('')
  const itemsPerPage = 5

  const totalPages = Math.ceil(sellerList.length / itemsPerPage)
  const startIndex = (currentPage - 1) * itemsPerPage
  const currentSellers = sellerList.slice(startIndex, startIndex + itemsPerPage)

  const handleApprove = (id: number) => {
    setSellerList((prev) =>
      prev.map((seller) =>
        seller.id === id ? { ...seller, status: 'Approved' } : seller
      )
    )
  }

  const handleReject = (id: number) => {
    setSellerList((prev) =>
      prev.map((seller) =>
        seller.id === id ? { ...seller, status: 'Rejected', notes: rejectNotes } : seller
      )
    )
    setShowModal(false)
    setRejectNotes('')
  }

  const openRejectModal = (seller: Seller) => {
    setSelectedSeller(seller)
    setShowModal(true)
  }

  return (
    <div className="flex min-h-screen bg-slate-50">
      <Sidebar />

      <div className="flex-1 p-8 ml-64">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h1 className="text-3xl font-bold text-slate-800 mb-2">Approve Sellers</h1>
            <p className="text-slate-600 mb-8">Review and approve seller applications</p>

            <div className="bg-white rounded-xl shadow-sm overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-slate-50 border-b border-slate-200">
                    <tr>
                      {['Reference No.', 'Seller Name', 'Address', 'GST/PAN', 'Status', 'Actions'].map((header) => (
                        <th
                          key={header}
                          className="px-6 py-4 text-left text-sm font-semibold text-slate-700"
                        >
                          {header}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200">
                    {currentSellers.map((seller) => (
                      <tr key={seller.id} className="hover:bg-slate-50 transition">
                        <td className="px-6 py-4 text-sm text-slate-600">{seller.referenceNo}</td>
                        <td className="px-6 py-4 text-sm font-medium text-slate-800">{seller.name}</td>
                        <td className="px-6 py-4 text-sm text-slate-600">{seller.address}</td>
                        <td className="px-6 py-4 text-sm text-slate-600">{seller.gstPan}</td>
                        <td className="px-6 py-4">
                          <span
                            className={`inline-flex px-3 py-1 rounded-full text-xs font-medium ${
                              seller.status === 'Approved'
                                ? 'bg-green-100 text-green-700'
                                : seller.status === 'Rejected'
                                ? 'bg-red-100 text-red-700'
                                : 'bg-yellow-100 text-yellow-700'
                            }`}
                          >
                            {seller.status}
                          </span>
                        </td>
                        <td className="px-6 py-4">
                          <div className="flex space-x-2">
                            {seller.status === 'Pending' && (
                              <>
                                <button
                                  onClick={() => handleApprove(seller.id)}
                                  className="p-2 bg-green-100 text-green-600 rounded-lg hover:bg-green-200 transition"
                                  title="Approve"
                                >
                                  <Check size={16} />
                                </button>
                                <button
                                  onClick={() => openRejectModal(seller)}
                                  className="p-2 bg-red-100 text-red-600 rounded-lg hover:bg-red-200 transition"
                                  title="Reject"
                                >
                                  <X size={16} />
                                </button>
                              </>
                            )}
                            <button
                              onClick={() => setSelectedSeller(seller)}
                              className="p-2 bg-blue-100 text-blue-600 rounded-lg hover:bg-blue-200 transition"
                              title="View Details"
                            >
                              <Eye size={16} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div className="flex items-center justify-between px-6 py-4 border-t border-slate-200">
                <div className="text-sm text-slate-600">
                  Showing {startIndex + 1}–{Math.min(startIndex + itemsPerPage, sellerList.length)} of {sellerList.length} sellers
                </div>
                <div className="flex space-x-2">
                  <button
                    onClick={() => setCurrentPage((prev) => Math.max(1, prev - 1))}
                    disabled={currentPage === 1}
                    className="p-2 border border-slate-300 rounded-lg hover:bg-slate-50 disabled:opacity-50 disabled:cursor-not-allowed transition"
                  >
                    <ChevronLeft size={20} />
                  </button>
                  {[...Array(totalPages)].map((_, i) => (
                    <button
                      key={i}
                      onClick={() => setCurrentPage(i + 1)}
                      className={`px-4 py-2 rounded-lg transition ${
                        currentPage === i + 1
                          ? 'bg-blue-600 text-white'
                          : 'border border-slate-300 hover:bg-slate-50'
                      }`}
                    >
                      {i + 1}
                    </button>
                  ))}
                  <button
                    onClick={() => setCurrentPage((prev) => Math.min(totalPages, prev + 1))}
                    disabled={currentPage === totalPages}
                    className="p-2 border border-slate-300 rounded-lg hover:bg-slate-50 disabled:opacity-50 disabled:cursor-not-allowed transition"
                  >
                    <ChevronRight size={20} />
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
      {showModal && selectedSeller && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white rounded-xl p-6 max-w-md w-full mx-4"
          >
            <h3 className="text-xl font-semibold text-slate-800 mb-4">Reject Seller</h3>
            <textarea
              value={rejectNotes}
              onChange={(e) => setRejectNotes(e.target.value)}
              placeholder="Enter rejection notes..."
              className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent outline-none transition mb-4"
              rows={4}
            />
            <div className="flex space-x-3">
              <button
                onClick={() => handleReject(selectedSeller.id)}
                className="flex-1 bg-red-600 text-white py-2 rounded-lg font-semibold hover:bg-red-700 transition"
              >
                Confirm Reject
              </button>
              <button
                onClick={() => {
                  setShowModal(false)
                  setRejectNotes('')
                }}
                className="flex-1 bg-slate-200 text-slate-700 py-2 rounded-lg font-semibold hover:bg-slate-300 transition"
              >
                Cancel
              </button>
            </div>
          </motion.div>
        </div>
      )}
      {selectedSeller && !showModal && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50"
          onClick={() => setSelectedSeller(null)}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white rounded-xl p-6 max-w-2xl w-full mx-4 max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex justify-between items-start mb-6">
              <h3 className="text-2xl font-semibold text-slate-800">Seller Details</h3>
              <button onClick={() => setSelectedSeller(null)} className="text-slate-400 hover:text-slate-600">
                <X size={24} />
              </button>
            </div>
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-slate-600 mb-1">Reference Number</p>
                  <p className="font-semibold text-slate-800">{selectedSeller.referenceNo}</p>
                </div>
                <div>
                  <p className="text-sm text-slate-600 mb-1">Status</p>
                  <span
                    className={`inline-flex px-3 py-1 rounded-full text-xs font-medium ${
                      selectedSeller.status === 'Approved'
                        ? 'bg-green-100 text-green-700'
                        : selectedSeller.status === 'Rejected'
                        ? 'bg-red-100 text-red-700'
                        : 'bg-yellow-100 text-yellow-700'
                    }`}
                  >
                    {selectedSeller.status}
                  </span>
                </div>
              </div>

              <div>
                <p className="text-sm text-slate-600 mb-1">Seller Name</p>
                <p className="font-semibold text-slate-800">{selectedSeller.name}</p>
              </div>

              <div>
                <p className="text-sm text-slate-600 mb-1">Address</p>
                <p className="text-slate-800">{selectedSeller.address}</p>
              </div>

              <div>
                <p className="text-sm text-slate-600 mb-1">GST/PAN</p>
                <p className="font-semibold text-slate-800">{selectedSeller.gstPan}</p>
              </div>
              {selectedSeller.products?.length ? (
                <div>
                  <p className="text-sm text-slate-600 mb-3">Products</p>
                  <div className="space-y-3">
                    {selectedSeller.products.map((product, index) => (
                      <div key={index} className="border border-slate-200 rounded-lg p-4">
                        <div className="flex items-start space-x-4">
                          <img
                            src={product.image}
                            alt={product.name}
                            className="w-20 h-20 object-cover rounded-lg"
                          />
                          <div className="flex-1">
                            <h4 className="font-semibold text-slate-800 mb-1">{product.name}</h4>
                            <div className="grid grid-cols-3 gap-2 text-sm">
                              <div>
                                <p className="text-slate-600">Price</p>
                                <p className="font-semibold text-slate-800">₹{product.price}</p>
                              </div>
                              <div>
                                <p className="text-slate-600">Stock</p>
                                <p className="font-semibold text-slate-800">{product.stock}</p>
                              </div>
                              <div>
                                <p className="text-slate-600">Location</p>
                                <p className="font-semibold text-slate-800">{product.location}</p>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ) : null}

              {selectedSeller.notes && (
                <div>
                  <p className="text-sm text-slate-600 mb-1">Rejection Notes</p>
                  <p className="text-red-600 bg-red-50 p-3 rounded-lg">{selectedSeller.notes}</p>
                </div>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </div>
  )
}

export default ApproveSeller
