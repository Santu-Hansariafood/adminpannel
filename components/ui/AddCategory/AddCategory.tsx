'use client'

import { useState, ChangeEvent, FormEvent } from 'react'
import { motion } from 'framer-motion'
import { Upload, X } from 'lucide-react'
import Sidebar from '@/components/ui/Sidebar/Sidebar'
import ProductType from '@/components/ui/ProductType/ProductType'

interface FormData {
  productName: string
  productType: string
  productImage: File | null
}

const AddCategory = () => {
  const [formData, setFormData] = useState<FormData>({
    productName: '',
    productType: '',
    productImage: null
  })
  const [preview, setPreview] = useState<string | null>(null)
  const [success, setSuccess] = useState(false)

  const handleImageChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      setFormData({ ...formData, productImage: file })
      const reader = new FileReader()
      reader.onloadend = () => setPreview(reader.result as string)
      reader.readAsDataURL(file)
    }
  }

  const removeImage = () => {
    setFormData({ ...formData, productImage: null })
    setPreview(null)
  }

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    console.log('Category added:', formData)
    setSuccess(true)
    setTimeout(() => {
      setSuccess(false)
      setFormData({ productName: '', productType: '', productImage: null })
      setPreview(null)
    }, 2000)
  }

  return (
    <div className="flex min-h-screen bg-slate-50">
      <Sidebar />
      <div className="flex-1 ml-64 p-8">
        <div className="max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h1 className="text-3xl font-bold text-slate-800 mb-2">Add Category</h1>
            <p className="text-slate-600 mb-8">Create a new product category</p>

            {success && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-green-50 text-green-600 px-6 py-4 rounded-lg mb-6"
              >
                Category added successfully!
              </motion.div>
            )}

            <form
              onSubmit={handleSubmit}
              className="bg-white rounded-xl shadow-sm p-8"
            >
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    Product Name
                  </label>
                  <input
                    type="text"
                    value={formData.productName}
                    onChange={(e) =>
                      setFormData({ ...formData, productName: e.target.value })
                    }
                    className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"
                    placeholder="Enter product name"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    Product Type
                  </label>
                  <ProductType
                    value={formData.productType}
                    onChange={(value: string) =>
                      setFormData({ ...formData, productType: value })
                    }
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    Product Image
                  </label>
                  {!preview ? (
                    <label className="flex flex-col items-center justify-center w-full h-48 border-2 border-dashed border-slate-300 rounded-lg cursor-pointer hover:border-blue-500 transition">
                      <Upload className="text-slate-400 mb-2" size={40} />
                      <span className="text-sm text-slate-600">
                        Click to upload image
                      </span>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleImageChange}
                        className="hidden"
                        required
                      />
                    </label>
                  ) : (
                    <div className="relative">
                      <img
                        src={preview}
                        alt="Preview"
                        className="w-full h-48 object-cover rounded-lg"
                      />
                      <button
                        type="button"
                        onClick={removeImage}
                        className="absolute top-2 right-2 bg-red-500 text-white p-2 rounded-full hover:bg-red-600 transition"
                      >
                        <X size={16} />
                      </button>
                    </div>
                  )}
                </div>
                <button
                  type="submit"
                  className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition duration-200"
                >
                  Add Category
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </div>
  )
}

export default AddCategory
