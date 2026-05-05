import { createContext, useContext, useState, useEffect, useCallback, useRef } from 'react'
import { supabase } from '../lib/supabase'

const WeddingContext = createContext(null)

export function WeddingProvider({ children }) {
  const [data, setData] = useState({})
  const [syncStatus, setSyncStatus] = useState('loading')
  const timers = useRef({})
  const saving = useRef(new Set())

  useEffect(() => {
    const load = async () => {
      try {
        const { data: rows, error } = await supabase.from('wedding_data').select('*')
        if (error) throw error
        const parsed = {}
        rows.forEach(r => {
          try { parsed[r.key] = JSON.parse(r.value) } catch { parsed[r.key] = r.value }
        })
        setData(parsed)
        setSyncStatus('synced')
      } catch {
        setSyncStatus('offline')
      }
    }
    load()

    const channel = supabase
      .channel('wedding_realtime')
      .on('postgres_changes', { event: '*', schema: 'public', table: 'wedding_data' }, payload => {
        const row = payload.new || payload.old
        if (!row || saving.current.has(row.key)) return
        try {
          const val = JSON.parse(row.value)
          setData(prev => ({ ...prev, [row.key]: val }))
        } catch {
          setData(prev => ({ ...prev, [row.key]: row.value }))
        }
      })
      .subscribe()

    return () => supabase.removeChannel(channel)
  }, [])

  const updateSection = useCallback((key, value) => {
    setData(prev => ({ ...prev, [key]: value }))
    setSyncStatus('syncing')
    clearTimeout(timers.current[key])
    timers.current[key] = setTimeout(async () => {
      saving.current.add(key)
      try {
        await supabase.from('wedding_data').upsert(
          { key, value: JSON.stringify(value), updated_at: new Date().toISOString() },
          { onConflict: 'key' }
        )
        setSyncStatus('synced')
      } catch {
        setSyncStatus('offline')
      }
      setTimeout(() => saving.current.delete(key), 2000)
    }, 700)
  }, [])

  const setField = useCallback((sectionKey, field, value) => {
    setData(prev => {
      const next = { ...prev, [sectionKey]: { ...(prev[sectionKey] || {}), [field]: value } }
      setSyncStatus('syncing')
      clearTimeout(timers.current[sectionKey])
      timers.current[sectionKey] = setTimeout(async () => {
        saving.current.add(sectionKey)
        try {
          await supabase.from('wedding_data').upsert(
            { key: sectionKey, value: JSON.stringify(next[sectionKey]), updated_at: new Date().toISOString() },
            { onConflict: 'key' }
          )
          setSyncStatus('synced')
        } catch {
          setSyncStatus('offline')
        }
        setTimeout(() => saving.current.delete(sectionKey), 2000)
      }, 700)
      return next
    })
  }, [])

  return (
    <WeddingContext.Provider value={{ data, syncStatus, updateSection, setField }}>
      {children}
    </WeddingContext.Provider>
  )
}

export const useWedding = () => useContext(WeddingContext)

export function useSection(key) {
  const { data, updateSection, setField } = useWedding()
  const section = data[key] || {}
  const update = useCallback(val => updateSection(key, val), [key, updateSection])
  const set = useCallback((field, val) => setField(key, field, val), [key, setField])
  return [section, update, set]
}
