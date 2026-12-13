import axios from 'axios'

const baseURL = process.env.NEXT_PUBLIC_API

if (!baseURL) {
  throw new Error('NEXT_PUBLIC_API não está definida')
}

export const api = axios.create({ baseURL })
