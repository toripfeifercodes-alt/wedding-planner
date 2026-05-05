import { useState, useRef } from 'react'
import { supabase } from '../lib/supabase'

export default function ImageUploader({ images = [], onChange, label = 'Images', sectionKey = 'general' }) {
  const [uploading, setUploading] = useState(false)
  const [error, setError] = useState('')
  const inputRef = useRef()

  const upload = async (files) => {
    if (!files.length) return
    setUploading(true)
    setError('')

    const uploaded = []
    for (const file of Array.from(files)) {
      if (!file.type.startsWith('image/')) continue
      const ext = file.name.split('.').pop()
      const path = `${sectionKey}/${Date.now()}-${Math.random().toString(36).slice(2)}.${ext}`

      const { error: uploadError } = await supabase.storage
        .from('wedding-images')
        .upload(path, file, { cacheControl: '3600', upsert: false })

      if (uploadError) {
        setError(`Upload failed: ${uploadError.message}`)
        continue
      }

      const { data } = supabase.storage.from('wedding-images').getPublicUrl(path)
      uploaded.push({ id: Date.now() + Math.random(), url: data.publicUrl, path, caption: '' })
    }

    onChange([...images, ...uploaded])
    setUploading(false)
  }

  const remove = async (img) => {
    if (img.path) {
      await supabase.storage.from('wedding-images').remove([img.path])
    }
    onChange(images.filter(i => i.id !== img.id))
  }

  const updateCaption = (id, caption) => {
    onChange(images.map(i => i.id === id ? { ...i, caption } : i))
  }

  return (
    <div className="image-uploader">
      <div className="iu-header">
        <div className="subsection-title">{label}</div>
        <button
          className="btn btn-primary btn-sm"
          onClick={() => inputRef.current?.click()}
          disabled={uploading}
        >
          {uploading ? 'Uploading…' : '+ Add Photos'}
        </button>
      </div>

      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        multiple
        style={{ display: 'none' }}
        onChange={e => upload(e.target.files)}
        onClick={e => { e.target.value = '' }}
      />

      {error && <div className="iu-error">{error}</div>}

      {images.length === 0 && !uploading && (
        <div
          className="iu-dropzone"
          onClick={() => inputRef.current?.click()}
        >
          <div className="iu-drop-icon">🖼️</div>
          <div className="iu-drop-text">Tap to upload photos</div>
          <div className="iu-drop-sub">JPG, PNG, HEIC — any size</div>
        </div>
      )}

      {uploading && (
        <div className="iu-uploading">
          <div className="spinner" style={{ width: 24, height: 24 }} />
          <span>Uploading…</span>
        </div>
      )}

      {images.length > 0 && (
        <div className="iu-grid">
          {images.map(img => (
            <div key={img.id} className="iu-tile">
              <img src={img.url} alt={img.caption || 'inspo'} className="iu-img" />
              <div className="iu-tile-overlay">
                <button className="iu-remove" onClick={() => remove(img)} title="Remove">✕</button>
              </div>
              <input
                className="iu-caption"
                value={img.caption || ''}
                onChange={e => updateCaption(img.id, e.target.value)}
                placeholder="Add a caption…"
              />
            </div>
          ))}
          <div
            className="iu-add-tile"
            onClick={() => inputRef.current?.click()}
          >
            <span>+</span>
            <span style={{ fontSize: 12 }}>Add more</span>
          </div>
        </div>
      )}
    </div>
  )
}
