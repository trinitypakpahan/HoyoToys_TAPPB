import { useState, useEffect, useCallback } from 'react'
import merchandiseService from '../services/merchandiseService'

export function useMerchandise() {
  const [merch, setMerch] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  const fetchMerch = useCallback(async () => {
    try {
      setLoading(true)
      const res = await merchandiseService.getMerchandise()
      if (res.success) setMerch(res.data)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => { fetchMerch() }, [fetchMerch])
  return { merch, loading, error }
}

export function useMerchDetail(id) {
  const [merch, setMerch] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  const fetchDetail = useCallback(async () => {
    if (!id) return
    try {
      setLoading(true)
      const res = await merchandiseService.getMerchById(id)
      if (res.success) setMerch(res.data)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }, [id])

  useEffect(() => { fetchDetail() }, [fetchDetail])
  return { merch, loading, error }
}