'use client'

import { useState, useEffect } from 'react'
import { createClient } from '@supabase/supabase-js'
import { useRouter } from 'next/navigation'

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
)

export default function Anunciar() {
  const [user, setUser] = useState<any>(null)
  const router = useRouter()
  
  const [title, setTitle] = useState('')
  const [type, setType] = useState('apartamento')
  const [transaction, setTransaction] = useState('aluguel')
  const [price, setPrice] = useState('')
  const [bedrooms, setBedrooms] = useState('1')
  const [neighborhood, setNeighborhood] = useState('')
  const [city, setCity] = useState('')
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    supabase.auth.getUser().then(({ data }) => {
      if (!data.user) {
        alert('Você precisa estar logado para anunciar!')
        router.push('/login')
      } else {
        setUser(data.user)
      }
    })
  }, [router])

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)

    const { error } = await supabase.from('properties').insert([{
      owner_id: user.id,
      title,
      type,
      transaction,
      price: Number(price),
      bedrooms: Number(bedrooms),
      neighborhood,
      city,
      state: 'SP',
      status: 'active'
    }])

    setLoading(false)
    if (error) alert('Erro: ' + error.message)
    else {
      alert('Imóvel cadastrado com sucesso!')
      router.push('/')
    }
  }

  if (!user) return <p style={{ textAlign: 'center', marginTop: '50px' }}>Verificando usuário...</p>

  return (
    <div style={{ maxWidth: '600px', margin: '50px auto', padding: '20px', backgroundColor: 'white', borderRadius: '12px', boxShadow: '0 4px 10px rgba(0,0,0,0.1)' }}>
      <h1 style={{ fontSize: '24px', fontWeight: 'bold', marginBottom: '20px' }}>Anunciar um imóvel</h1>
      
      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
        <input type="text" placeholder="Título do imóvel" value={title} onChange={e => setTitle(e.target.value)} required style={{ padding: '10px', border: '1px solid #ccc', borderRadius: '8px' }} />
        
        <div style={{ display: 'flex', gap: '10px' }}>
          <select value={type} onChange={e => setType(e.target.value)} style={{ flex: 1, padding: '10px', border: '1px solid #ccc', borderRadius: '8px' }}>
            <option value="apartamento">Apartamento</option>
            <option value="casa">Casa</option>
            <option value="kitnet">Kitnet</option>
          </select>

          <select value={transaction} onChange={e => setTransaction(e.target.value)} style={{ flex: 1, padding: '10px', border: '1px solid #ccc', borderRadius: '8px' }}>
            <option value="aluguel">Aluguel</option>
            <option value="venda">Venda</option>
          </select>
        </div>

        <input type="number" placeholder="Preço (R$)" value={price} onChange={e => setPrice(e.target.value)} required style={{ padding: '10px', border: '1px solid #ccc', borderRadius: '8px' }} />
        <input type="number" placeholder="Quantos quartos?" value={bedrooms} onChange={e => setBedrooms(e.target.value)} required style={{ padding: '10px', border: '1px solid #ccc', borderRadius: '8px' }} />
        <input type="text" placeholder="Bairro" value={neighborhood} onChange={e => setNeighborhood(e.target.value)} required style={{ padding: '10px', border: '1px solid #ccc', borderRadius: '8px' }} />
        <input type="text" placeholder="Cidade" value={city} onChange={e => setCity(e.target.value)} required style={{ padding: '10px', border: '1px solid #ccc', borderRadius: '8px' }} />

        <button type="submit" disabled={loading} style={{ padding: '12px', backgroundColor: '#0b3b24', color: 'white', borderRadius: '8px', fontWeight: 'bold', border: 'none', cursor: 'pointer', marginTop: '10px' }}>
          {loading ? 'Salvando...' : 'Publicar Imóvel'}
        </button>
      </form>
    </div>
  )
}