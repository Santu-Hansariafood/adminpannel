'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Plus, Palette } from 'lucide-react'

interface Color {
  name: string
  hex: string
}

interface ColorPickerProps {
  selectedColors: Color[]
  onChange: (colors: Color[]) => void
}

const ColorPicker: React.FC<ColorPickerProps> = ({ selectedColors = [], onChange }) => {
  const [showPicker, setShowPicker] = useState(false)
  const [customColor, setCustomColor] = useState<string>('#000000')

  const predefinedColors: Color[] = [
    { name: 'Red', hex: '#EF4444' },
    { name: 'Blue', hex: '#3B82F6' },
    { name: 'Green', hex: '#10B981' },
    { name: 'Yellow', hex: '#F59E0B' },
    { name: 'Purple', hex: '#8B5CF6' },
    { name: 'Pink', hex: '#EC4899' },
    { name: 'Orange', hex: '#F97316' },
    { name: 'Teal', hex: '#14B8A6' },
    { name: 'Indigo', hex: '#6366F1' },
    { name: 'Cyan', hex: '#06B6D4' },
    { name: 'Black', hex: '#000000' },
    { name: 'White', hex: '#FFFFFF' },
    { name: 'Gray', hex: '#6B7280' },
    { name: 'Brown', hex: '#92400E' },
    { name: 'Navy', hex: '#1E3A8A' },
    { name: 'Maroon', hex: '#7F1D1D' },
  ]

  const addColor = (color: Color) => {
    if (!selectedColors.some(c => c.hex === color.hex)) {
      onChange([...selectedColors, color])
    }
  }

  const removeColor = (hexToRemove: string) => {
    onChange(selectedColors.filter(c => c.hex !== hexToRemove))
  }

  const addCustomColor = () => {
    const colorName = `Custom ${customColor}`
    const newColor: Color = { name: colorName, hex: customColor }
    if (!selectedColors.some(c => c.hex === customColor)) {
      onChange([...selectedColors, newColor])
    }
    setShowPicker(false)
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={() => setShowPicker(!showPicker)}
          className="px-4 py-2 bg-slate-100 text-slate-700 rounded-lg hover:bg-slate-200 transition font-medium flex items-center gap-2"
        >
          <Palette size={18} />
          {showPicker ? 'Hide Color Picker' : 'Show Color Picker'}
        </button>
        <span className="text-sm text-slate-600">
          {selectedColors.length} {selectedColors.length === 1 ? 'color' : 'colors'} selected
        </span>
      </div>
      <AnimatePresence>
        {showPicker && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="border border-slate-200 rounded-lg p-6 bg-slate-50"
          >
            <h3 className="text-sm font-semibold text-slate-800 mb-4">Predefined Colors</h3>

            <div className="grid grid-cols-4 sm:grid-cols-6 md:grid-cols-8 gap-3 mb-6">
              {predefinedColors.map((color) => {
                const isSelected = selectedColors.some(c => c.hex === color.hex)
                return (
                  <button
                    key={color.hex}
                    type="button"
                    onClick={() => addColor(color)}
                    disabled={isSelected}
                    className={`group relative aspect-square rounded-lg border-2 transition ${
                      isSelected
                        ? 'border-blue-500 opacity-50 cursor-not-allowed'
                        : 'border-slate-300 hover:border-slate-400 cursor-pointer'
                    }`}
                    style={{ backgroundColor: color.hex }}
                    title={color.name}
                  >
                    {isSelected ? (
                      <div className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-30 rounded-lg">
                        <span className="text-white text-xs font-bold">✓</span>
                      </div>
                    ) : (
                      <div className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-0 group-hover:bg-opacity-20 rounded-lg transition">
                        <Plus className="text-white opacity-0 group-hover:opacity-100 transition" size={20} />
                      </div>
                    )}
                  </button>
                )
              })}
            </div>
            <div className="border-t border-slate-300 pt-6">
              <h3 className="text-sm font-semibold text-slate-800 mb-4">Custom Color</h3>
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-3 flex-1">
                  <input
                    type="color"
                    value={customColor}
                    onChange={(e) => setCustomColor(e.target.value)}
                    className="h-12 w-20 rounded-lg border-2 border-slate-300 cursor-pointer"
                  />
                  <input
                    type="text"
                    value={customColor}
                    onChange={(e) => setCustomColor(e.target.value)}
                    className="flex-1 px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition font-mono text-sm"
                    placeholder="#000000"
                    pattern="^#[0-9A-Fa-f]{6}$"
                  />
                </div>
                <button
                  type="button"
                  onClick={addCustomColor}
                  className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition font-medium flex items-center gap-2"
                >
                  <Plus size={18} />
                  Add
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      {selectedColors.length > 0 && (
        <div className="border border-slate-200 rounded-lg p-4 bg-white">
          <h3 className="text-sm font-semibold text-slate-800 mb-3">Selected Colors</h3>
          <div className="flex flex-wrap gap-3">
            {selectedColors.map((color) => (
              <div
                key={color.hex}
                className="group flex items-center gap-2 bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 hover:border-slate-300 transition"
              >
                <div
                  className="w-6 h-6 rounded border-2 border-slate-300"
                  style={{ backgroundColor: color.hex }}
                />
                <div className="flex flex-col">
                  <span className="text-sm font-medium text-slate-800">{color.name}</span>
                  <span className="text-xs text-slate-500 font-mono">{color.hex}</span>
                </div>
                <button
                  type="button"
                  onClick={() => removeColor(color.hex)}
                  className="ml-2 text-red-600 hover:text-red-800 opacity-0 group-hover:opacity-100 transition"
                >
                  <X size={16} />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

export default ColorPicker
