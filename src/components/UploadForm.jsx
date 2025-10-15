import React, { useState } from 'react'
import { uploadImageFile, uploadImageUrl } from '../api'

export default function UploadForm({ onUploaded }) {
  const [file, setFile] = useState(null)
  const [url, setUrl] = useState('')
  const [name, setName] = useState('')
  const [category, setCategory] = useState('')
  const [busy, setBusy] = useState(false)
  const [err, setErr] = useState('')

  async function handleSubmit(e) {
    e.preventDefault();
    setErr('');
    setBusy(true);
    try {
      let res;
      if (file) {
        res = await uploadImageFile(file, name, category);
      } else if (url) {
        res = await uploadImageUrl(url, name, category);
      } else {
        throw new Error('Choose a file or provide an image URL');
      }
      if (res?.ok) {
        setFile(null); setUrl(''); setName(''); setCategory('');
        onUploaded && onUploaded(res.product);
      } else {
        throw new Error(res?.error || 'Upload failed');
      }
    } catch (e) {
      setErr(e.message || String(e));
    } finally { setBusy(false); }
  }

  return (
    <form onSubmit={handleSubmit} className="bg-white p-4 rounded-2xl shadow space-y-3">
      <h2 className="text-sm font-semibold">Upload product</h2>

      <label className="block text-xs">Name</label>
      <input value={name} onChange={e=>setName(e.target.value)} className="w-full input" placeholder="Product name (optional)" />

      <label className="block text-xs">Category</label>
      <input value={category} onChange={e=>setCategory(e.target.value)} className="w-full input" placeholder="Category (optional)" />

      <div className="flex gap-2">
        <div className="flex-1">
          <label className="block text-xs">File</label>
          <input type="file" accept="image/*" onChange={e=>setFile(e.target.files?.[0]||null)} className="w-full" />
        </div>
        <div className="flex-1">
          <label className="block text-xs">OR Image URL</label>
          <input value={url} onChange={e=>setUrl(e.target.value)} placeholder="https://..." className="w-full input" />
        </div>
      </div>

      {err && <div className="text-sm text-red-600">{err}</div>}

      <div className="flex gap-2">
        <button disabled={busy} className="ml-auto bg-indigo-600 text-white px-4 py-2 rounded-lg hover:opacity-90">{busy ? 'Uploading...' : 'Upload'}</button>
      </div>

      <style>{`.input{border:1px solid #e5e7eb;padding:0.5rem;border-radius:0.5rem}`}</style>
    </form>
  )
}