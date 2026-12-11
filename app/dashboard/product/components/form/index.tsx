'use client'

import { Button } from '@/app/dashboard/components/button'
import { getCookieClient } from '@/lib/cookieClient'
import { api } from '@/services/api'
import { UploadCloud } from 'lucide-react'
import Image from 'next/image'
import { useRouter } from 'next/router'
import { ChangeEvent, useState } from 'react'
import { toast } from 'sonner'

const ALLOWED_TYPES = ['image/png', 'image/jpeg', 'image/webp']

interface CategoryProps {
  id: string
  name: string
}

interface Props {
  categories: CategoryProps[]
}

export function Form({ categories }: Props) {
  const router = useRouter()
  const [image, setImage] = useState<File>()
  const [previewImage, setPreviewImage] = useState('')

  async function handleRegisterProduct(formData: FormData) {
    const category = formData.get('category')
    const name = formData.get('name')
    const price = formData.get('price')
    const description = formData.get('description')

    if (!name || !category || !price || !description || !image) {
      toast.warning('Preencha todos os campos')
      return
    }

    const data = new FormData()

    data.append('name', name)
    data.append('price', price)
    data.append('description', description)
    data.append('categoryId', categories[Number(category)].id)
    data.append('file', image)

    const token = await getCookieClient()

    console.log('TOKEN:', token)

    await api.post('/product', data, {
      headers: {
        Authorization: `Bearer ${token}`
      }
    })

    toast.success('Produto cadastrado com sucesso')
    router.push('/dashboard')
  }

  function handleFile(e: ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0]

    if (!file) return

    if (!ALLOWED_TYPES.includes(file.type)) {
      toast.error('Envie apenas imagens (PNG, JPEG ou WebP)')
      e.target.value = ''
      return
    }

    if (previewImage) {
      URL.revokeObjectURL(previewImage)
    }

    setImage(file)
    setPreviewImage(URL.createObjectURL(file))
  }

  return (
    <main className="mx-auto flex w-full max-w-6xl flex-col items-center px-4 py-8">
      <h1 className="mb-6 text-center text-2xl font-bold text-white sm:text-3xl">
        Novo Formulario
      </h1>

      <form
        action={handleRegisterProduct}
        className="flex w-full max-w-md flex-col gap-5 rounded-2xl border border-white/10 bg-white/5 p-6 sm:p-8"
      >
        <label className="group relative flex aspect-video w-full cursor-pointer items-center justify-center overflow-hidden rounded-xl border-2 border-dashed border-white/20 bg-dark-900 transition-colors hover:border-green-900 focus-within:border-green-900">
          {!previewImage && (
            <span className="flex flex-col items-center gap-2 text-gray-100 transition-colors group-hover:text-green-900">
              <UploadCloud size={30} />
              <span className="text-sm">Clique para enviar uma imagem</span>
            </span>
          )}

          <input
            type="file"
            required
            accept="image/png, image/jpeg, image/webp"
            onChange={handleFile}
            className="sr-only"
          />

          {previewImage && (
            <Image
              alt="Imagem do preview"
              src={previewImage}
              fill={true}
              quality={100}
              priority
              className="object-contain"
            />
          )}
        </label>

        <select
          name="category"
          aria-label="Categoria"
          className="h-12 rounded-lg border border-white/10 bg-dark-900 px-4 text-white focus:border-green-900"
        >
          {categories.map((category, index) => (
            <option key={category.id} value={index} className="bg-dark-900">
              {category.name}
            </option>
          ))}
        </select>

        <input
          type="text"
          name="name"
          placeholder="Digite o nome do produto"
          required
          className="h-12 rounded-lg border border-white/10 bg-dark-900 px-4 text-white placeholder:text-gray-100 focus:border-green-900"
        />

        <input
          type="text"
          inputMode="decimal"
          name="price"
          placeholder="Digite o preco"
          required
          className="h-12 rounded-lg border border-white/10 bg-dark-900 px-4 text-white placeholder:text-gray-100 focus:border-green-900"
        />

        <textarea
          placeholder="Digite a descrição do produto"
          name="description"
          required
          className="min-h-32 resize-y rounded-lg border border-white/10 bg-dark-900 p-4 text-white placeholder:text-gray-100 focus:border-green-900"
        ></textarea>

        <Button name="Cadastrar produto" />
      </form>
    </main>
  )
}
