'use server'

import { auth } from '@/lib/auth'
import { db } from '@/lib/db'
import { orders, order_items } from '@/lib/db/schema'
import { eq, desc } from 'drizzle-orm'
import { headers } from 'next/headers'

async function getUserId() {
  const session = await auth.api.getSession({ headers: await headers() })
  if (!session?.user) throw new Error('Unauthorized')
  return session.user.id
}

export async function createOrder(orderData: {
  shippingAddress: Record<string, string>
  paymentMethod?: string
  notes?: string
  items: Array<{
    productId: number
    quantity: number
    name: string
    price: number
    productSnapshot?: Record<string, any>
  }>
  total: number
}) {
  try {
    const userId = await getUserId()

    const [newOrder] = await db
      .insert(orders)
      .values({
        userId,
        status: 'pending',
        total: orderData.total,
        shippingAddress: orderData.shippingAddress,
        paymentMethod: orderData.paymentMethod,
        paymentStatus: 'pending',
        notes: orderData.notes,
      })
      .returning()

    // Insert order items
    if (orderData.items && orderData.items.length > 0) {
      await db.insert(order_items).values(
        orderData.items.map((item) => ({
          orderId: newOrder.id,
          productId: item.productId,
          quantity: item.quantity,
          unitPrice: item.price,
          totalPrice: item.price * item.quantity,
          productSnapshot: item.productSnapshot || { name: item.name, price: item.price },
        }))
      )
    }

    return newOrder
  } catch (error) {
    console.error('[v0] Error creating order:', error)
    throw error
  }
}

export async function getUserOrders() {
  try {
    const userId = await getUserId()

    return await db
      .select()
      .from(orders)
      .where(eq(orders.userId, userId))
      .orderBy(desc(orders.createdAt))
  } catch (error) {
    console.error('[v0] Error fetching user orders:', error)
    throw error
  }
}

export async function getOrderById(orderId: number) {
  try {
    const userId = await getUserId()

    const [order] = await db
      .select()
      .from(orders)
      .where(eq(orders.id, orderId))
      .limit(1)

    if (!order || order.userId !== userId) {
      throw new Error('Pedido não encontrado')
    }

    const items = await db
      .select()
      .from(order_items)
      .where(eq(order_items.orderId, orderId))

    return { ...order, items }
  } catch (error) {
    console.error('[v0] Error fetching order:', error)
    throw error
  }
}

export async function updateOrderStatus(orderId: number, status: string) {
  try {
    const userId = await getUserId()

    // Verify ownership
    const [order] = await db
      .select()
      .from(orders)
      .where(eq(orders.id, orderId))
      .limit(1)

    if (!order || order.userId !== userId) {
      throw new Error('Pedido não encontrado')
    }

    await db
      .update(orders)
      .set({ status, updatedAt: new Date() })
      .where(eq(orders.id, orderId))

    return true
  } catch (error) {
    console.error('[v0] Error updating order status:', error)
    throw error
  }
}
