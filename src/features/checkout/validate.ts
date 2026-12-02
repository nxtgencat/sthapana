export const validators = {
  phone: (value: string) => /^[6-9]\d{9}$/.test(value),
  pincode: (value: string) => /^\d{6}$/.test(value),
  vpa: (value: string) => /^[A-Za-z0-9._-]{2,}@[a-z]{2,}$/i.test(value),
  card: (value: string) => /^\d{16}$/.test(value.replace(/\s/g, '')),
}

export const validateUpi = validators.vpa
