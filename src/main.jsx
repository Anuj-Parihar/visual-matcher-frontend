import React from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'
import './index.css'
import Home from './pages/Home'
import ProductsPage from './pages/ProductsPage'
import SearchResultsPage from './pages/SearchResultsPage'

function AppRouter() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-gray-50">
        <header className="bg-white shadow">
          <div className="container mx-auto px-4 py-4 flex items-center justify-between">
            <Link to="/" className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-indigo-500 to-pink-500 rounded-md flex items-center justify-center text-white font-bold">VM</div>
              <div>
                <h1 className="text-lg font-semibold">Visual Matcher</h1>
                <p className="text-xs text-gray-500">Find visually similar products</p>
              </div>
            </Link>
            <nav className="space-x-4">
              <Link to="/" className="text-sm text-gray-700 hover:text-indigo-600">Home</Link>
              <Link to="/products" className="text-sm text-gray-700 hover:text-indigo-600">Products</Link>
            </nav>
          </div>
        </header>

        <main className="container mx-auto p-4">
          <Routes>
            <Route path="/" element={<Home/>} />
            <Route path="/products" element={<ProductsPage/>} />
            <Route path="/search" element={<SearchResultsPage/>} />
          </Routes>
        </main>

        <footer className="text-center text-xs text-gray-500 py-6">© {new Date().getFullYear()} Visual Matcher</footer>
      </div>
    </BrowserRouter>
  )
}

createRoot(document.getElementById('root')).render(<AppRouter />)