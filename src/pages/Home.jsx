import React, { useState } from 'react'
import UploadForm from '../components/UploadForm'
import SearchPanel from '../components/SearchPanel'
import ProductCard from '../components/ProductCard'

export default function Home(){
  const [results, setResults] = useState([])
  const [lastUploaded, setLastUploaded] = useState(null)

  return (
    <div className="grid gap-6 lg:grid-cols-3">
      <div className="lg:col-span-2 space-y-6">
        <SearchPanel onResults={setResults} />

        <div className="bg-white p-4 rounded-2xl shadow">
          <h3 className="text-sm font-semibold mb-3">Search results preview</h3>
          {results.length === 0 ? (
            <div className="text-sm text-gray-500">No results yet — try searching above.</div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
              {results.map((r, i) => (
                <ProductCard key={i} product={{...r.product, score: r.score}} showScore />
              ))}
            </div>
          )}
        </div>
      </div>

      <aside>
        <UploadForm onUploaded={(p)=>{ setLastUploaded(p); alert('Uploaded: '+p.name) }} />

        {lastUploaded && (
          <div className="mt-4 bg-white p-3 rounded-xl shadow">
            <h4 className="text-sm font-medium">Last uploaded</h4>
            <div className="mt-2"><ProductCard product={lastUploaded} /></div>
          </div>
        )}
      </aside>
    </div>
  )
}