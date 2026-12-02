import { z } from 'zod'

export const collectionSchema = z.object({
  slug: z.string(),
  name: z.string(),
  shortName: z.string(),
  line: z.string(),
  description: z.string(),
  order: z.number().int(),
  cover: z.string().nullable(),
  thumbs: z.array(z.string()),
})
export type Collection = z.infer<typeof collectionSchema>

export const productSchema = z.object({
  id: z.string(),
  slug: z.string(),
  name: z.string(),
  devaName: z.string().optional(),
  subtitle: z.string().optional(),
  badge: z.string().optional(),
  collectionSlug: z.string(),
  line: z.string(),
  story: z.string(),
  /** Product photograph. The only product image in the build. */
  image: z.string(),
  pricePaise: z.number().int().nonnegative(),
  stock: z.number().int().nonnegative(),
  materialNotes: z.string(),
  careNotes: z.string(),
  featured: z.boolean(),
  heroOrder: z.number().int().optional(),
  tags: z.array(z.string()),
})
export type Product = z.infer<typeof productSchema>

export const couponSchema = z.object({
  code: z.string(),
  kind: z.enum(['percent', 'flat']),
  value: z.number().int(),
  maxDiscountPaise: z.number().int().nullable(),
  minSubtotalPaise: z.number().int(),
  expiresAt: z.string().nullable(),
  active: z.boolean(),
  label: z.string(),
})
export type Coupon = z.infer<typeof couponSchema>

export const pincodeSchema = z.object({
  pincode: z.string().regex(/^\d{6}$/),
  city: z.string(),
  state: z.string(),
  express: z.boolean(),
  cod: z.boolean(),
  etaStandardDays: z.number().int(),
  etaExpressDays: z.number().int().nullable(),
})
export type Pincode = z.infer<typeof pincodeSchema>

export const addressSchema = z.object({
  id: z.string(),
  label: z.string(),
  name: z.string().min(2, 'Enter a name'),
  phone: z.string().regex(/^[6-9]\d{9}$/, 'Enter a 10-digit mobile number'),
  line1: z.string().min(5, 'Enter the street and building'),
  line2: z.string().optional().default(''),
  city: z.string().min(2, 'Enter a city'),
  state: z.string().min(2, 'Enter a state'),
  pincode: z.string().regex(/^\d{6}$/, 'Enter a 6-digit pincode'),
  gstin: z.string().optional().default(''),
  isDefault: z.boolean().optional().default(false),
})
export type Address = z.infer<typeof addressSchema>

export const userSchema = z.object({
  id: z.string(),
  name: z.string(),
  phone: z.string(),
  email: z.string().email().optional().or(z.literal('')),
})
export type User = z.infer<typeof userSchema>

export const cartLineSchema = z.object({
  productId: z.string(),
  qty: z.number().int().min(1).max(99),
})
export type CartLine = z.infer<typeof cartLineSchema>

export const orderItemSchema = z.object({
  productId: z.string(),
  name: z.string(),
  qty: z.number().int(),
  unitPricePaise: z.number().int(),
  lineTotalPaise: z.number().int(),
})
export type OrderItem = z.infer<typeof orderItemSchema>

export const orderStatusSchema = z.enum([
  'placed',
  'finishing',
  'packed',
  'dispatched',
  'delivered',
  'cancelled',
])
export type OrderStatus = z.infer<typeof orderStatusSchema>

export const orderSchema = z.object({
  id: z.string(),
  clientKey: z.string(),
  createdAt: z.string(),
  status: orderStatusSchema,
  items: z.array(orderItemSchema),
  address: addressSchema,
  contact: z.object({ name: z.string(), phone: z.string(), email: z.string().optional() }),
  delivery: z.object({
    method: z.enum(['standard', 'express']),
    label: z.string(),
    windowLabel: z.string(),
    feePaise: z.number().int(),
  }),
  amounts: z.object({
    subtotalPaise: z.number().int(),
    discountPaise: z.number().int(),
    shippingPaise: z.number().int(),
    codFeePaise: z.number().int(),
    totalPaise: z.number().int(),
    gstIncludedPaise: z.number().int(),
  }),
  couponCode: z.string().nullable(),
  payment: z.object({
    method: z.enum(['upi', 'card', 'netbanking', 'cod']),
    label: z.string(),
    reference: z.string(),
  }),
  note: z.string().optional(),
})
export type Order = z.infer<typeof orderSchema>

export const reminderSchema = z.object({
  id: z.string(),
  name: z.string().min(1),
  occasionSlug: z.string(),
  date: z.string(),
})
export type Reminder = z.infer<typeof reminderSchema>

export const shippingMethodSchema = z.object({
  id: z.enum(['standard', 'express']),
  label: z.string(),
  line: z.string(),
  feePaise: z.number().int(),
  etaLabel: z.string(),
  available: z.boolean(),
})
export type ShippingMethod = z.infer<typeof shippingMethodSchema>

export const searchResultSchema = z.object({
  products: z.array(productSchema),
  collections: z.array(collectionSchema),
  total: z.number().int(),
})
export type SearchResult = z.infer<typeof searchResultSchema>

export const faqSchema = z.object({ id: z.string(), q: z.string(), a: z.string() })
export type Faq = z.infer<typeof faqSchema>
