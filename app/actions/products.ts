'use server'

import { db } from '@/lib/db'
import { products, categories } from '@/lib/db/schema'
import { eq, like, and, desc } from 'drizzle-orm'

export async function getProducts(categorySlug?: string, search?: string) {
  try {
    let query = db
      .select()
      .from(products)
      .where(and(eq(products.isActive, true)))

    if (categorySlug && categorySlug !== 'all') {
      const category = await db
        .select()
        .from(categories)
        .where(eq(categories.slug, categorySlug))
        .limit(1)

      if (category.length > 0) {
        query = db
          .select()
          .from(products)
          .where(
            and(
              eq(products.isActive, true),
              eq(products.categoryId, category[0].id)
            )
          )
      }
    }

    if (search) {
      const baseQuery = query as any
      return baseQuery.where(like(products.name, `%${search}%`)).orderBy(desc(products.createdAt))
    }

    return (query as any).orderBy(desc(products.createdAt))
  } catch (error) {
    console.error('[v0] Error fetching products:', error)
    throw error
  }
}

export async function getProductBySlug(slug: string) {
  try {
    const result = await db
      .select()
      .from(products)
      .where(eq(products.slug, slug))
      .limit(1)

    return result[0] || null
  } catch (error) {
    console.error('[v0] Error fetching product:', error)
    throw error
  }
}

export async function getFeaturedProducts() {
  try {
    return await db
      .select()
      .from(products)
      .where(and(eq(products.isActive, true), eq(products.isFeatured, true)))
      .orderBy(desc(products.createdAt))
      .limit(6)
  } catch (error) {
    console.error('[v0] Error fetching featured products:', error)
    throw error
  }
}

export async function getCategories() {
  try {
    return await db.select().from(categories).orderBy(categories.name)
  } catch (error) {
    console.error('[v0] Error fetching categories:', error)
    throw error
  }
}
