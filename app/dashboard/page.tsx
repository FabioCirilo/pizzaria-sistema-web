import { api } from '@/services/api'
export const instant = false
import { Orders } from './components/orders'
import { getCookieServer } from '@/lib/cookieServer'
import { OrderProps } from '@/lib/order.type'

async function getOrders(): Promise<OrderProps[] | []> {
  try {
    const token = await getCookieServer()

    const response = await api.get('/listOrders', {
      headers: {
        Authorization: `Bearer ${token}`
      }
    })

    return response.data || []
  } catch (err) {
    console.log(err)
    return []
  }
}
export default async function Dashboard() {
  const order = await getOrders()

  console.log(order)

  return (
    <>
      <Orders />
    </>
  )
}
