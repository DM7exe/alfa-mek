import './instrument'
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import * as Sentry from '@sentry/react'
import './index.css'
import App from './App.tsx'
import { PRODUCTS } from './data/products'

const applyCatalog = async () => {
  try {
    const controller = new AbortController()
    const timer = setTimeout(() => controller.abort(), 3000)
    const res = await fetch('/api/products', { signal: controller.signal })
    clearTimeout(timer)
    if (!res.ok) return
    const data = (await res.json()) as {
      ok?: boolean
      products?: { slug: string; priceHT: number | null; stock: number | null }[]
    }
    if (!data?.ok || !Array.isArray(data.products)) return
    const overrides = new Map(data.products.map((item) => [item.slug, item]))
    PRODUCTS.forEach((product) => {
      const override = overrides.get(product.slug)
      if (!override) return
      if (typeof override.priceHT === 'number') product.priceHT = override.priceHT
      if (typeof override.stock === 'number') product.stock = override.stock
    })
  } catch {
    // the catalogue stays at its default values
  }
}

const render = () =>
  createRoot(document.getElementById('root')!, {
    onUncaughtError: Sentry.reactErrorHandler(),
    onCaughtError: Sentry.reactErrorHandler(),
    onRecoverableError: Sentry.reactErrorHandler(),
  }).render(
    <StrictMode>
      <App />
    </StrictMode>,
  )

applyCatalog().finally(render)
