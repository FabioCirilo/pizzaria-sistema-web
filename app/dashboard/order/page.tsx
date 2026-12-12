export const instant = false

import { api } from '@/services/api'
import { getCookieServer } from '@/lib/cookieServer'
import { Form } from './components/form'

async function getProducts() {
  try {
    const token = await getCookieServer()

    const response = await api.get('/category/product', {
      headers: { Authorization: `Bearer ${token}` }
    })

    return response.data || []
  } catch (err) {
    console.log(err)
    return []
  }
}

export default async function Order() {
  const products = await getProducts()

  return <Form products={products} />
}
