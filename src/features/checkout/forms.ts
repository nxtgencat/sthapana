import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { z } from 'zod'

export const contactSchema = z.object({
  name: z.string().min(2, 'Enter the name for this order'),
  phone: z.string().regex(/^[6-9]\d{9}$/, 'Enter a 10-digit mobile number'),
  email: z.string().email('Enter a valid email').or(z.literal('')),
})
export type ContactForm = z.infer<typeof contactSchema>

export const addressSchema = z.object({
  label: z.string(),
  name: z.string().min(2, 'Enter a name'),
  phone: z.string().regex(/^[6-9]\d{9}$/, 'Enter a 10-digit mobile number'),
  line1: z.string().min(5, 'Enter the street and building'),
  line2: z.string(),
  city: z.string().min(2, 'Enter a city'),
  state: z.string().min(2, 'Enter a state'),
  pincode: z.string().regex(/^\d{6}$/, 'Enter a 6-digit pincode'),
  gstin: z
    .string()
    .regex(/^$|^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z]{1}[1-9A-Z]{1}Z[0-9A-Z]{1}$/, 'Enter a valid GSTIN or leave empty'),
  isDefault: z.boolean(),
})
export type AddressForm = z.infer<typeof addressSchema>

export function useContactForm(defaults?: Partial<ContactForm>) {
  return useForm<ContactForm>({
    resolver: zodResolver(contactSchema),
    defaultValues: { name: '', phone: '', email: '', ...defaults },
    mode: 'onBlur',
  })
}

export function useAddressForm(defaults?: Partial<AddressForm>) {
  return useForm<AddressForm>({
    resolver: zodResolver(addressSchema),
    defaultValues: {
      label: 'Home',
      name: '',
      phone: '',
      line1: '',
      line2: '',
      city: '',
      state: '',
      pincode: '',
      gstin: '',
      isDefault: false,
      ...defaults,
    },
    mode: 'onBlur',
  })
}
