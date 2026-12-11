'use server'

import { api } from '@/services/api'
import { getCookieServer } from '@/lib/cookieServer'
import { isAxiosError } from 'axios'

export async function createProduct(data: FormData) {
  const token = await getCookieServer()

  try {
    await api.post('/product', data, {
      headers: { Authorization: `Bearer ${token}` }
    })
  } catch (err) {
    if (isAxiosError(err)) {
      console.log('STATUS:', err.response?.status, err.response?.data)
    } else {
      console.log(err)
    }

    return { error: 'Não foi possível cadastrar o produto' }
  }

  return { success: true }
}
