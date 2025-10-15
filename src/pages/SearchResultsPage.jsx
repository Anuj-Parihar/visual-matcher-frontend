import React, { useEffect, useState } from 'react'
import ProductCard from '../components/ProductCard'

export default function SearchResultsPage(){
  const [results, setResults] = useState([])

  useEffect(()=>{
    const s = sessionStorage.getItem('vm_search_results');
    if (s) setResults(JSON.parse(s));
  }, [])

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-semibold">Search results</h2>
        <div className="text-sm text-gray-500">Found: {results.length}</div>
      </div>

      {results.length === 0 ? (
        <div className="text-sm text-gray-500">No results. Run a search from the home page.</div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
          {results.map((r,i) => (
            <ProductCard key={i} product={{...r.product, score: r.score}} showScore />
          ))}
        </div>
      )}
    </div>
  )
}