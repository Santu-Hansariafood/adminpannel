'use client'

import { useState, ChangeEvent, FormEvent, KeyboardEvent } from 'react'
import { motion } from 'framer-motion'
import { Upload, X, Tag } from 'lucide-react'
import ProductType from '@/components/ui/ProductType/ProductType'
import ColorPicker from '@/components/ui/ColorPicker/ColorPicker'
import Sidebar from '@/components/ui/Sidebar/Sidebar'

interface ProductFormData {
  productName: string
  category: string
  originalPrice: string
  sellingPrice: string
  price: string
  stock: string
  location: string
  productImage: File | null
  description: string
  sizeChart: File | null
  specialFeatures: string[]
  sizes: string[]
  sizeInput: string
  colors: string[]
}

const AddProduct = () => {
  const [formData, setFormData] = useState<ProductFormData>({
    productName: '',
    category: '',
    originalPrice: '',
    sellingPrice: '',
    price: '',
    stock: '',
    location: '',
    productImage: null,
    description: '',
    sizeChart: null,
    specialFeatures: [],
    sizes: [],
    sizeInput: '',
    colors: [],
  })

  const [preview, setPreview] = useState<string | null>(null)
  const [sizeChartPreview, setSizeChartPreview] = useState<string | null>(null)
  const [featureInput, setFeatureInput] = useState<string>('')
  const [success, setSuccess] = useState<boolean>(false)
  const [sizeError, setSizeError] = useState<string>('')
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

  const handleSizeChartChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      setFormData({ ...formData, sizeChart: file })
      const reader = new FileReader()
      reader.onloadend = () => setSizeChartPreview(reader.result as string)
      reader.readAsDataURL(file)
    }
  }

  const removeSizeChart = () => {
    setFormData({ ...formData, sizeChart: null })
    setSizeChartPreview(null)
  }

  const addFeature = () => {
    const trimmed = featureInput.trim()
    if (trimmed && !formData.specialFeatures.includes(trimmed)) {
      setFormData({
        ...formData,
        specialFeatures: [...formData.specialFeatures, trimmed],
      })
      setFeatureInput('')
    }
  }

  const removeFeature = (feature: string) => {
    setFormData({
      ...formData,
      specialFeatures: formData.specialFeatures.filter((f) => f !== feature),
    })
  }

  const handleFeatureKeyPress = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      e.preventDefault()
      addFeature()
    }
  }

  const handleSizeInput = (e: ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, sizeInput: e.target.value })
    setSizeError('')
  }

  const processSizes = () => {
    const input = formData.sizeInput.trim()
    if (!input) {
      setSizeError('Please enter at least one size')
      return
    }

    const sizesArray = input
      .split(',')
      .map((size) => size.trim())
      .filter((size) => size.length > 0)

    if (sizesArray.length === 0) {
      setSizeError('Please enter valid sizes separated by commas')
      return
    }

    const uniqueSizes = [...new Set(sizesArray)]
    setFormData({ ...formData, sizes: uniqueSizes })
  }

  const removeSizeFromArray = (sizeToRemove: string) => {
    setFormData({
      ...formData,
      sizes: formData.sizes.filter((size) => size !== sizeToRemove),
    })
  }

  const clearAllSizes = () => {
    setFormData({ ...formData, sizes: [], sizeInput: '' })
    setSizeError('')
  }

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    console.log('Product added:', formData)
    setSuccess(true)

    setTimeout(() => {
      setSuccess(false)
      setFormData({
        productName: '',
        category: '',
        originalPrice: '',
        sellingPrice: '',
        price: '',
        stock: '',
        location: '',
        productImage: null,
        description: '',
        sizeChart: null,
        specialFeatures: [],
        sizes: [],
        sizeInput: '',
        colors: [],
      })
      setPreview(null)
      setSizeChartPreview(null)
      setFeatureInput('')
      setSizeError('')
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
            <h1 className="text-3xl font-bold text-slate-800 mb-2">Add Product</h1>
            <p className="text-slate-600 mb-8">Add a new product to inventory</p>

            {success && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-green-50 text-green-600 px-6 py-4 rounded-lg mb-6"
              >
                Product added successfully!
              </motion.div>
            )}

            <form onSubmit={handleSubmit} className="bg-white rounded-xl shadow-sm p-8 space-y-6">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Product Name
                </label>
                <input
                  type="text"
                  value={formData.productName}
                  onChange={(e) => setFormData({ ...formData, productName: e.target.value })}
                  className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none transition"
                  placeholder="Enter product name"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Product Type
                </label>
                <ProductType
                  value={formData.category}
                  onChange={(value: string) => setFormData({ ...formData, category: value })}
                />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    Original Price (₹)
                  </label>
                  <input
                    type="number"
                    value={formData.originalPrice}
                    onChange={(e) =>
                      setFormData({ ...formData, originalPrice: e.target.value })
                    }
                    className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none transition"
                    min="0"
                    step="0.01"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    Selling Price (₹)
                  </label>
                  <input
                    type="number"
                    value={formData.sellingPrice}
                    onChange={(e) =>
                      setFormData({ ...formData, sellingPrice: e.target.value })
                    }
                    className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none transition"
                    min="0"
                    step="0.01"
                    required
                  />
                  {formData.originalPrice &&
                    formData.sellingPrice &&
                    parseFloat(formData.sellingPrice) > parseFloat(formData.originalPrice) && (
                      <p className="text-sm text-red-600 mt-1">
                        Selling price should not exceed original price
                      </p>
                    )}
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Available Sizes
                </label>
                <div className="flex gap-2 mb-3">
                  <input
                    type="text"
                    value={formData.sizeInput}
                    onChange={handleSizeInput}
                    onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), processSizes())}
                    className={`flex-1 px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none ${
                      sizeError ? 'border-red-500' : 'border-slate-300'
                    }`}
                    placeholder="Enter sizes separated by commas (S, M, L, XL)"
                  />
                  <button
                    type="button"
                    onClick={processSizes}
                    className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition font-medium"
                  >
                    Add Sizes
                  </button>
                </div>
                {sizeError && <p className="text-sm text-red-600">{sizeError}</p>}

                {formData.sizes.length > 0 && (
                  <div className="border border-slate-200 rounded-lg p-4">
                    <div className="flex justify-between mb-3">
                      <h4 className="text-sm font-medium text-slate-700">
                        Size Preview ({formData.sizes.length})
                      </h4>
                      <button
                        type="button"
                        onClick={clearAllSizes}
                        className="text-sm text-red-600 hover:text-red-800 font-medium"
                      >
                        Clear All
                      </button>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {formData.sizes.map((size, i) => (
                        <div
                          key={i}
                          className="flex items-center gap-2 bg-blue-50 text-blue-700 px-3 py-2 rounded-lg border border-blue-200"
                        >
                          <span>{size}</span>
                          <button
                            type="button"
                            onClick={() => removeSizeFromArray(size)}
                            className="text-blue-700 hover:text-blue-900"
                          >
                            <X size={16} />
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Product Image
                </label>
                {!preview ? (
                  <label className="flex flex-col items-center justify-center w-full h-48 border-2 border-dashed border-slate-300 rounded-lg cursor-pointer hover:border-blue-500 transition">
                    <Upload className="text-slate-400 mb-2" size={40} />
                    <span className="text-sm text-slate-600">Click to upload image</span>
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
                Add Product
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </div>
  )
}

export default AddProduct
