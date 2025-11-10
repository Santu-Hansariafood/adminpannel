'use client';

import { useState, ChangeEvent, KeyboardEvent } from 'react';
import { motion } from 'framer-motion';
import { Plus, X, ChevronDown, Edit2, Trash2, AlertCircle } from 'lucide-react';
import Sidebar from '@/components/ui/Sidebar/Sidebar';

interface ProductTypeData {
  id: number;
  name: string;
  subcategories: string[];
}

interface ProductTypeProps {
  value?: string;
  onChange?: (value: string) => void;
  required?: boolean;
  showManagement?: boolean;
}

const ProductType: React.FC<ProductTypeProps> = ({
  value,
  onChange,
  required = false,
  showManagement = true,
}) => {
  const [productTypes, setProductTypes] = useState<ProductTypeData[]>([
    { id: 1, name: 'Electronics', subcategories: ['Mobile', 'Laptop', 'Camera', 'Audio', 'Gaming'] },
    { id: 2, name: 'Clothing', subcategories: ['Men', 'Women', 'Kids', 'Accessories'] },
    { id: 3, name: 'Home & Garden', subcategories: ['Furniture', 'Decor', 'Kitchen', 'Garden Tools'] },
    { id: 4, name: 'Sports', subcategories: ['Fitness', 'Outdoor', 'Team Sports', 'Water Sports'] },
    { id: 5, name: 'Books', subcategories: ['Fiction', 'Non-Fiction', 'Educational', 'Comics'] },
  ]);

  const [newTypeName, setNewTypeName] = useState('');
  const [newSubcategory, setNewSubcategory] = useState('');
  const [selectedTypeId, setSelectedTypeId] = useState<number | null>(null);
  const [expandedTypes, setExpandedTypes] = useState<number[]>([]);
  const [editingType, setEditingType] = useState<number | null>(null);
  const [editValue, setEditValue] = useState('');
  const [success, setSuccess] = useState('');
  const [validationError, setValidationError] = useState('');
  const [touched, setTouched] = useState(false);

  const showSuccess = (message: string) => {
    setSuccess(message);
    setTimeout(() => setSuccess(''), 2500);
  };

  const addProductType = () => {
    if (newTypeName.trim()) {
      const newType: ProductTypeData = {
        id: productTypes.length + 1,
        name: newTypeName.trim(),
        subcategories: [],
      };
      setProductTypes([...productTypes, newType]);
      setNewTypeName('');
      showSuccess('✅ Product type added successfully!');
    }
  };

  const addSubcategory = () => {
    if (newSubcategory.trim() && selectedTypeId) {
      setProductTypes((prev) =>
        prev.map((type) =>
          type.id === selectedTypeId
            ? { ...type, subcategories: [...type.subcategories, newSubcategory.trim()] }
            : type
        )
      );
      setNewSubcategory('');
      showSuccess('✅ Subcategory added successfully!');
    }
  };

  const deleteProductType = (id: number) => {
    setProductTypes((prev) => prev.filter((type) => type.id !== id));
    showSuccess('🗑️ Product type deleted successfully!');
  };

  const deleteSubcategory = (typeId: number, subcategory: string) => {
    setProductTypes((prev) =>
      prev.map((type) =>
        type.id === typeId
          ? { ...type, subcategories: type.subcategories.filter((sub) => sub !== subcategory) }
          : type
      )
    );
    showSuccess('🗑️ Subcategory deleted!');
  };

  const toggleExpand = (id: number) => {
    setExpandedTypes((prev) =>
      prev.includes(id) ? prev.filter((typeId) => typeId !== id) : [...prev, id]
    );
  };

  const startEdit = (type: ProductTypeData) => {
    setEditingType(type.id);
    setEditValue(type.name);
  };

  const saveEdit = (id: number) => {
    if (editValue.trim()) {
      setProductTypes((prev) =>
        prev.map((type) => (type.id === id ? { ...type, name: editValue.trim() } : type))
      );
      setEditingType(null);
      setEditValue('');
      showSuccess('✅ Product type updated!');
    }
  };

  if (!showManagement) {
    return (
      <div className="w-full">
        <div className="relative">
          <select
            value={value || ''}
            onChange={(e) => onChange?.(e.target.value)}
            onBlur={() => setTouched(true)}
            required={required}
            className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none transition bg-white ${
              validationError && touched ? 'border-red-500' : 'border-slate-300'
            }`}
          >
            <option value="">Select product type</option>
            {productTypes.map((type) => (
              <optgroup key={type.id} label={type.name}>
                <option value={type.name}>{type.name}</option>
                {type.subcategories.map((sub, idx) => (
                  <option key={idx} value={`${type.name} - ${sub}`}>
                    {type.name} - {sub}
                  </option>
                ))}
              </optgroup>
            ))}
          </select>
          <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" size={20} />
        </div>
        {validationError && touched && (
          <div className="flex items-center gap-2 mt-2 text-red-600">
            <AlertCircle size={16} />
            <p className="text-sm">{validationError}</p>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="flex min-h-screen bg-slate-100">
      <Sidebar />

      <main className="flex-1 ml-64 p-10">
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="max-w-5xl mx-auto"
        >
          <h1 className="text-3xl font-bold text-slate-800 mb-2">Product Types Management</h1>
          <p className="text-slate-500 mb-8">Add, edit, or manage product types and their subcategories.</p>

          {success && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-green-50 border border-green-200 text-green-700 px-6 py-3 rounded-lg mb-6 shadow-sm"
            >
              {success}
            </motion.div>
          )}

          <section className="bg-white p-8 rounded-2xl shadow-md mb-8 border border-slate-200">
            <h2 className="text-xl font-semibold text-slate-800 mb-4">Add New Product Type</h2>
            <div className="flex gap-3">
              <input
                type="text"
                value={newTypeName}
                onChange={(e) => setNewTypeName(e.target.value)}
                onKeyDown={(e: KeyboardEvent<HTMLInputElement>) => e.key === 'Enter' && addProductType()}
                className="flex-1 px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none transition"
                placeholder="Enter product type name"
              />
              <button
                onClick={addProductType}
                className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition font-medium flex items-center gap-2"
              >
                <Plus size={20} />
                Add Type
              </button>
            </div>
          </section>
          <section className="bg-white p-8 rounded-2xl shadow-md mb-8 border border-slate-200">
            <h2 className="text-xl font-semibold text-slate-800 mb-4">Add Subcategory</h2>
            <div className="space-y-4">
              <select
                value={selectedTypeId || ''}
                onChange={(e) => setSelectedTypeId(Number(e.target.value))}
                className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none transition"
              >
                <option value="">Select product type</option>
                {productTypes.map((type) => (
                  <option key={type.id} value={type.id}>
                    {type.name}
                  </option>
                ))}
              </select>
              <div className="flex gap-3">
                <input
                  type="text"
                  value={newSubcategory}
                  onChange={(e) => setNewSubcategory(e.target.value)}
                  onKeyDown={(e: KeyboardEvent<HTMLInputElement>) => e.key === 'Enter' && addSubcategory()}
                  className="flex-1 px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none transition"
                  placeholder="Enter subcategory name"
                  disabled={!selectedTypeId}
                />
                <button
                  onClick={addSubcategory}
                  disabled={!selectedTypeId}
                  className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition font-medium flex items-center gap-2 disabled:bg-slate-300 disabled:cursor-not-allowed"
                >
                  <Plus size={20} />
                  Add Subcategory
                </button>
              </div>
            </div>
          </section>
          <section className="bg-white p-8 rounded-2xl shadow-md border border-slate-200">
            <h2 className="text-xl font-semibold text-slate-800 mb-6">Manage Product Types</h2>
            <div className="space-y-3">
              {productTypes.map((type) => (
                <div key={type.id} className="border border-slate-200 rounded-xl overflow-hidden shadow-sm">
                  <div className="flex items-center justify-between p-4 bg-slate-50">
                    <div className="flex items-center gap-3 flex-1">
                      <button onClick={() => toggleExpand(type.id)} className="text-slate-600 hover:text-slate-800">
                        <ChevronDown
                          size={20}
                          className={`transition-transform ${expandedTypes.includes(type.id) ? 'rotate-180' : ''}`}
                        />
                      </button>
                      {editingType === type.id ? (
                        <input
                          type="text"
                          value={editValue}
                          onChange={(e) => setEditValue(e.target.value)}
                          onKeyDown={(e: KeyboardEvent<HTMLInputElement>) => e.key === 'Enter' && saveEdit(type.id)}
                          className="flex-1 px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                          autoFocus
                        />
                      ) : (
                        <span className="font-medium text-slate-800">{type.name}</span>
                      )}
                    </div>

                    <div className="flex items-center gap-2">
                      {editingType === type.id ? (
                        <>
                          <button
                            onClick={() => saveEdit(type.id)}
                            className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition text-sm font-medium"
                          >
                            Save
                          </button>
                          <button
                            onClick={() => setEditingType(null)}
                            className="px-4 py-2 bg-slate-300 text-slate-700 rounded-lg hover:bg-slate-400 transition text-sm font-medium"
                          >
                            Cancel
                          </button>
                        </>
                      ) : (
                        <>
                          <button
                            onClick={() => startEdit(type)}
                            className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition"
                          >
                            <Edit2 size={18} />
                          </button>
                          <button
                            onClick={() => deleteProductType(type.id)}
                            className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition"
                          >
                            <Trash2 size={18} />
                          </button>
                        </>
                      )}
                    </div>
                  </div>

                  {expandedTypes.includes(type.id) && type.subcategories.length > 0 && (
                    <div className="p-4 bg-white border-t border-slate-200">
                      <div className="flex flex-wrap gap-2">
                        {type.subcategories.map((sub, idx) => (
                          <div
                            key={idx}
                            className="flex items-center gap-2 bg-slate-100 text-slate-700 px-3 py-2 rounded-lg"
                          >
                            <span className="text-sm">{sub}</span>
                            <button
                              onClick={() => deleteSubcategory(type.id, sub)}
                              className="text-red-600 hover:text-red-800"
                            >
                              <X size={16} />
                            </button>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </section>
        </motion.div>
      </main>
    </div>
  );
};

export default ProductType;
