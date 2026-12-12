'use server'

import { isAxiosError } from 'axios'
import { api } from '@/services/api'
import { getCookieServer } from '@/lib/cookieServer'

export async function getOrderDetail(order_id: string) {
  const token = await getCookieServer()

  console.log('ORDER ID:', order_id)
  console.log('TOKEN:', token ? 'existe' : 'vazio')

  try {
    const response = await api.get('/order/detail', {
      headers: { Authorization: `Bearer ${token}` },
      params: { order_id }
    })

    console.log('DETALHE:', response.data)

    return { data: response.data }
  } catch (err) {
    if (isAxiosError(err)) {
      console.log('ERRO:', err.response?.status, err.response?.data)
    }

    return { error: 'Não foi possível carregar o pedido' }
  }
}
