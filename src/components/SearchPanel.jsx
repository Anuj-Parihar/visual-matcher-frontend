import React, { useState } from 'react'
import { searchByFile, searchByUrl } from '../api'
import { useNavigate } from 'react-router-dom'

export default function SearchPanel({ onResults }) {
  const [file, setFile] = useState(null)
  const [url, setUrl] = useState('')
  const [k, setK] = useState(12)
  const [busy, setBusy] = useState(false)
  const [err, setErr] = useState('')
  const navigate = useNavigate()

  async function doSearch(e) {
    e && e.preventDefault();
    setErr(''); setBusy(true);
    try {
      let resp;
      if (file) resp = await searchByFile(file, k);
      else if (url) resp = await searchByUrl(url, k);
      else throw new Error('Provide a file or URL to search');

      if (resp?.results) {
        onResults && onResults(resp.results);
        // navigate to /search to show results page
        navigate('/search', { replace: false });
        // store results in session so SearchResultsPage can read
        sessionStorage.setItem('vm_search_results', JSON.stringify(resp.results));
      } else {
        throw new Error(resp?.error || 'Search failed');
      }
    } catch (e) {
      setErr(e.message || String(e));
    } finally { setBusy(false); }
  }

  return (
    <form className="bg-white p-4 rounded-2xl shadow space-y-3" onSubmit={doSearch}>
      <h2 className="text-sm font-semibold">Search visually similar</h2>

      <div className="grid sm:grid-cols-3 gap-2">
        <div className="sm:col-span-2">
          <label className="text-xs">Image file</label>
          <input type="file" accept="image/*" onChange={e=>setFile(e.target.files?.[0]||null)} />
        </div>
        <div>
          <label className="text-xs">Top k</label>
          <input type="number" min={1} max={100} value={k} onChange={e=>setK(Number(e.target.value))} className="w-full input" />
        </div>
      </div>

      <div>
        <label className="text-xs">OR Image URL</label>
        <input value={url} onChange={e=>setUrl(e.target.value)} placeholder="https://..." className="w-full input" />
      </div>

      {err && <div className="text-sm text-red-600">{err}</div>}

      <div className="flex gap-2">
        <button type="submit" disabled={busy} className="ml-auto bg-indigo-600 text-white px-4 py-2 rounded-lg">{busy ? 'Searching...' : 'Search'}</button>
      </div>

      <style>{`.input{border:1px solid #e5e7eb;padding:0.5rem;border-radius:0.5rem}`}</style>
    </form>
  )
}