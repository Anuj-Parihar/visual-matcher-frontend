import React, { useEffect, useState } from 'react'
import { listProducts } from '../api'
import ProductCard from '../components/ProductCard'

export default function ProductsPage(){
  const [page, setPage] = useState(1)
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(false)
  const [totalLoaded, setTotalLoaded] = useState(0)

  useEffect(()=>{ fetchPage(page) }, [page])

  async function fetchPage(p){
    setLoading(true);
    try {
      const res = await listProducts(p, 24);
      setProducts(res.products || []);
      setTotalLoaded((res.products && res.products.length) || 0);
    } catch (e) {
      console.error(e);
      alert('Failed to load products: ' + e.message);
    } finally { setLoading(false); }
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-semibold">All products</h2>
        <div className="text-sm text-gray-500">Loaded: {totalLoaded}</div>
      </div>

      {loading ? (
        <div className="text-center text-gray-500">Loading...</div>
      ) : products.length === 0 ? (
        <div className="text-sm text-gray-500">No products found.</div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
          {products.map(p => <ProductCard key={p._id} product={p} />)}
        </div>
      )}

      <div className="flex items-center justify-center gap-2 mt-6">
        <button onClick={()=>setPage(s=>Math.max(1,s-1))} className="px-3 py-1 border rounded">Prev</button>
        <div className="px-3 py-1">Page {page}</div>
        <button onClick={()=>setPage(s=>s+1)} className="px-3 py-1 border rounded">Next</button>
      </div>
    </div>
  )
}
