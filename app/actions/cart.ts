'use server'

import { cookies } from 'next/headers'
import { db } from '@/lib/db'
import { products } from '@/lib/db/schema'
import { eq } from 'drizzle-orm'

interface CartItem {
  productId: number
  quantity: number
  name: string
  price: number
  image?: string
}

export async function getCart() {
  try {
    const cookieStore = await cookies()
    const cartJson = cookieStore.get('cart')?.value

    if (!cartJson) {
      return { items: [], total: 0 }
    }

    const cart = JSON.parse(cartJson)
    return cart
  } catch (error) {
    console.error('[v0] Error getting cart:', error)
    return { items: [], total: 0 }
  }
}

export async function addToCart(productId: number, quantity: number = 1) {
  try {
    const product = await db
      .select()
      .from(products)
      .where(eq(products.id, productId))
      .limit(1)

    if (!product.length) {
      throw new Error('Produto não encontrado')
    }

    const cookieStore = await cookies()
    const cartJson = cookieStore.get('cart')?.value
    let cart = cartJson ? JSON.parse(cartJson) : { items: [], total: 0 }

    const existingItem = cart.items.find((item: CartItem) => item.productId === productId)

    if (existingItem) {
      existingItem.quantity += quantity
    } else {
      cart.items.push({
        productId,
        quantity,
        name: product[0].name,
        price: product[0].price,
        image: product[0].images?.[0],
      })
    }

    cart.total = cart.items.reduce(
      (sum: number, item: CartItem) => sum + item.price * item.quantity,
      0
    )

    cookieStore.set('cart', JSON.stringify(cart), {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: 60 * 60 * 24 * 7, // 7 days
    })

    return cart
  } catch (error) {
    console.error('[v0] Error adding to cart:', error)
    throw error
  }
}

export async function removeFromCart(productId: number) {
  try {
    const cookieStore = await cookies()
    const cartJson = cookieStore.get('cart')?.value

    if (!cartJson) {
      return { items: [], total: 0 }
    }

    let cart = JSON.parse(cartJson)
    cart.items = cart.items.filter((item: CartItem) => item.productId !== productId)
    cart.total = cart.items.reduce(
      (sum: number, item: CartItem) => sum + item.price * item.quantity,
      0
    )

    cookieStore.set('cart', JSON.stringify(cart), {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: 60 * 60 * 24 * 7,
    })

    return cart
  } catch (error) {
    console.error('[v0] Error removing from cart:', error)
    throw error
  }
}

export async function updateCartQuantity(productId: number, quantity: number) {
  try {
    const cookieStore = await cookies()
    const cartJson = cookieStore.get('cart')?.value

    if (!cartJson) {
      return { items: [], total: 0 }
    }

    let cart = JSON.parse(cartJson)
    const item = cart.items.find((item: CartItem) => item.productId === productId)

    if (item) {
      if (quantity <= 0) {
        cart.items = cart.items.filter((item: CartItem) => item.productId !== productId)
      } else {
        item.quantity = quantity
      }
    }

    cart.total = cart.items.reduce(
      (sum: number, item: CartItem) => sum + item.price * item.quantity,
      0
    )

    cookieStore.set('cart', JSON.stringify(cart), {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: 60 * 60 * 24 * 7,
    })

    return cart
  } catch (error) {
    console.error('[v0] Error updating cart:', error)
    throw error
  }
}

export async function clearCart() {
  try {
    const cookieStore = await cookies()
    cookieStore.delete('cart')
    return { items: [], total: 0 }
  } catch (error) {
    console.error('[v0] Error clearing cart:', error)
    throw error
  }
}
