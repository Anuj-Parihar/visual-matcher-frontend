import React from 'react'

export default function ProductCard({ product, showScore }) {
  return (
    <div className="bg-white rounded-2xl shadow-sm overflow-hidden flex flex-col">
      <div className="aspect-[4/3] bg-gray-100">
        <img src={product.imageUrl} alt={product.name} className="w-full h-full object-cover" />
      </div>
      <div className="p-3 flex-1 flex flex-col">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-sm font-medium">{product.name}</h3>
            <p className="text-xs text-gray-500">{product.category}</p>
          </div>
          {showScore && <div className="text-sm font-semibold text-indigo-600">{(product.score || 0).toFixed(3)}</div>}
        </div>
        <div className="mt-3 text-xs text-gray-500 flex-1">
          {product.metadata && Object.keys(product.metadata).length > 0 ? Object.entries(product.metadata).slice(0,2).map(([k,v])=> (
            <div key={k}><strong className="text-gray-700">{k}:</strong> <span>{String(v)}</span></div>
          )) : <div className="text-gray-400">No metadata</div>}
        </div>
      </div>
    </div>
  )
}
