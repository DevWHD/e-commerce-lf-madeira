'use server'

import { auth } from '@/lib/auth'
import { db } from '@/lib/db'
import { products, orders, user as userTable } from '@/lib/db/schema'
import { eq } from 'drizzle-orm'
import { headers } from 'next/headers'

async function verifyAdmin() {
  const session = await auth.api.getSession({ headers: await headers() })
  if (!session?.user) throw new Error('Unauthorized')

  // Check if user is admin (you can implement role checking)
  // For now, we'll allow the creator or implement a simple check
  return session.user.id
}

export async function createProduct(productData: {
  name: string
  slug: string
  description?: string
  price: number
  compareAtPrice?: number
  categoryId?: number
  stock: number
  images?: string[]
  dimensions?: Record<string, any>
  material?: string
  wood?: string
  finish?: string
  isFeatured?: boolean
}) {
  try {
    await verifyAdmin()

    const [newProduct] = await db
      .insert(products)
      .values({
        name: productData.name,
        slug: productData.slug,
        description: productData.description,
        price: productData.price,
        compareAtPrice: productData.compareAtPrice,
        categoryId: productData.categoryId,
        stock: productData.stock,
        images: productData.images || [],
        dimensions: productData.dimensions,
        material: productData.material,
        wood: productData.wood,
        finish: productData.finish,
        isFeatured: productData.isFeatured || false,
      })
      .returning()

    return newProduct
  } catch (error) {
    console.error('[v0] Error creating product:', error)
    throw error
  }
}

export async function updateProduct(
  productId: number,
  productData: Partial<typeof productData>
) {
  try {
    await verifyAdmin()

    await db
      .update(products)
      .set({
        ...productData,
        updatedAt: new Date(),
      })
      .where(eq(products.id, productId))

    const [updated] = await db
      .select()
      .from(products)
      .where(eq(products.id, productId))
      .limit(1)

    return updated
  } catch (error) {
    console.error('[v0] Error updating product:', error)
    throw error
  }
}

export async function deleteProduct(productId: number) {
  try {
    await verifyAdmin()

    await db.delete(products).where(eq(products.id, productId))

    return true
  } catch (error) {
    console.error('[v0] Error deleting product:', error)
    throw error
  }
}

export async function getAllProducts() {
  try {
    await verifyAdmin()

    return await db.select().from(products)
  } catch (error) {
    console.error('[v0] Error fetching products:', error)
    throw error
  }
}

export async function getAllOrders() {
  try {
    await verifyAdmin()

    return await db.select().from(orders)
  } catch (error) {
    console.error('[v0] Error fetching orders:', error)
    throw error
  }
}

export async function getAllUsers() {
  try {
    await verifyAdmin()

    return await db.select().from(userTable)
  } catch (error) {
    console.error('[v0] Error fetching users:', error)
    throw error
  }
}

export async function getAdminStats() {
  try {
    await verifyAdmin()

    // Get total products
    const totalProducts = await db.select().from(products)

    // Get total orders
    const totalOrders = await db.select().from(orders)

    // Get total users
    const totalUsers = await db.select().from(userTable)

    // Calculate total revenue
    const totalRevenue = totalOrders.reduce((sum, order) => sum + Number(order.total), 0)

    // Count by status
    const pendingOrders = totalOrders.filter((o) => o.status === 'pending').length
    const completedOrders = totalOrders.filter((o) => o.status === 'completed').length

    return {
      totalProducts: totalProducts.length,
      totalOrders: totalOrders.length,
      totalUsers: totalUsers.length,
      totalRevenue,
      pendingOrders,
      completedOrders,
    }
  } catch (error) {
    console.error('[v0] Error fetching admin stats:', error)
    throw error
  }
}
