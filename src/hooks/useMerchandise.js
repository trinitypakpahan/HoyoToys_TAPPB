import { useState, useEffect } from 'react'

// DATA DUMMY SEMENTARA
const dummyData = [
  {
    id: 1,
    name: "Elysia 1/7 Scale Figure – Herrscher of Human Ego | Honkai Impact 3rd",
    category: "Figures",
    price: 399.99,
    old_price: 479.99,
    image_url: "/elysia.webp",
    description: "Figure Elysia eksklusif."
  },
  {
    id: 2,
    name: "Kafka 1/8 Scale Figure – Star Rail LIVE | Honkai: Star Rail",
    category: "Figures",
    price: 119.99,
    old_price: 149.99,
    image_url: "/kafka.webp",
    description: "Figure Kafka LIVE."
  },
  {
    id: 3,
    name: "Evelyn Chevalier 1/7 Scale Figure | Zenless Zone Zero",
    category: "Figures",
    price: 269.99,
    old_price: 299.99,
    image_url: "/evelyn.webp",
    description: "Figure Evelyn."
  },
  {
    id: 4,
    name: "Keqing Resplendent Feast 1/8 Scale Figure | Genshin Impact",
    category: "Figures",
    price: 109.99,
    old_price: null,
    image_url: "/keqing.webp",
    description: "Figure Keqing."
  }
]

export function useMerchandise() {
  const [merch, setMerch] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Simulasi loading API
    setTimeout(() => {
      setMerch(dummyData)
      setLoading(false)
    }, 500)
  }, [])

  return { merch, loading, error: null }
}

// Biarkan useMerchDetail tetap seperti aslinya
import merchandiseService from '../services/merchandiseService'
export function useMerchDetail(id) {
  const [merch, setMerch] = useState(null)
  const [loading, setLoading] = useState(true)
  
  useEffect(() => {
    setMerch(dummyData.find(item => item.id === Number(id)))
    setLoading(false)
  }, [id])
  
  return { merch, loading, error: null }
}