'use client'

import { useState } from 'react'
import { createClient } from '@supabase/supabase-js'
import { useRouter } from 'next/navigation'

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
)

export default function Login() {
  const [isLogin, setIsLogin] = useState(true)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [name, setName] = useState('')
  const [loading, setLoading] = useState(false)
  const [errorMsg, setErrorMsg] = useState('')
  const router = useRouter()

  async function handleAuth(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)
    setErrorMsg('')

    if (isLogin) {
      const { error } = await supabase.auth.signInWithPassword({ email, password })
      if (error) setErrorMsg(error.message)
      else router.push('/')
    } else {
      const { error } = await supabase.auth.signUp({ 
        email, 
        password,
        options: { data: { name: name, role: 'owner' } }
      })
      if (error) setErrorMsg(error.message)
      else {
        alert('Conta criada com sucesso!')
        router.push('/')
      }
    }
    setLoading(false)
  }

  return (
    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '100vh', backgroundColor: '#f4f4f5' }}>
      <div style={{ backgroundColor: 'white', padding: '40px', borderRadius: '12px', boxShadow: '0 4px 6px rgba(0,0,0,0.1)', width: '100%', maxWidth: '400px' }}>
        
        <h2 style={{ fontSize: '24px', marginBottom: '20px', textAlign: 'center', color: '#111' }}>
          {isLogin ? 'Entrar na VittaLar' : 'Criar uma conta'}
        </h2>

        {errorMsg && <p style={{ color: 'red', marginBottom: '10px', fontSize: '14px' }}>{errorMsg}</p>}

        <form onSubmit={handleAuth} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
          {!isLogin && (
            <input 
              type="text" 
              placeholder="Seu nome completo" 
              value={name} 
              onChange={(e) => setName(e.target.value)} 
              required 
              style={{ padding: '12px', border: '1px solid #ccc', borderRadius: '8px' }}
            />
          )}

          <input 
            type="email" 
            placeholder="Seu e-mail" 
            value={email} 
            onChange={(e) => setEmail(e.target.value)} 
            required 
            style={{ padding: '12px', border: '1px solid #ccc', borderRadius: '8px' }}
          />

          <input 
            type="password" 
            placeholder="Sua senha" 
            value={password} 
            onChange={(e) => setPassword(e.target.value)} 
            required 
            style={{ padding: '12px', border: '1px solid #ccc', borderRadius: '8px' }}
          />

          <button 
            type="submit" 
            disabled={loading} 
            style={{ padding: '12px', backgroundColor: '#0b3b24', color: 'white', borderRadius: '8px', fontWeight: 'bold', border: 'none', cursor: 'pointer' }}
          >
            {loading ? 'Aguarde...' : (isLogin ? 'Entrar' : 'Cadastrar')}
          </button>
        </form>

        <p style={{ textAlign: 'center', marginTop: '20px', fontSize: '14px', color: '#666' }}>
          {isLogin ? 'Ainda não tem conta?' : 'Já tem uma conta?'}
          <button 
            type="button"
            onClick={() => setIsLogin(!isLogin)} 
            style={{ background: 'none', border: 'none', color: '#0b3b24', fontWeight: 'bold', cursor: 'pointer', marginLeft: '5px' }}
          >
            {isLogin ? 'Cadastre-se' : 'Faça login'}
          </button>
        </p>

      </div>
    </div>
  )
}