'use client'

import { Suspense } from 'react'
import dynamic from 'next/dynamic'

const ShopClient = dynamic(() => import('../shop-client'), { ssr: false })


export default function ShopPage() {
  return (
    <Suspense fallback={null}>
      <ShopClient />
    </Suspense>
  )
}




