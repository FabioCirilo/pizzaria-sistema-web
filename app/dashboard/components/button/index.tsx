'use client'
import { useFormStatus } from 'react-dom'

interface ButtonProps {
  name: string
}

export function Button({ name }: ButtonProps) {
  const { pending } = useFormStatus()

  return (
    <button
      type="submit"
      disabled={pending}
      className="h-12 rounded-lg bg-green-900 font-semibold text-dark-900 transition-colors hover:bg-green-900/90"
    >
      {pending ? 'Carregando' : name}
    </button>
  )
}
