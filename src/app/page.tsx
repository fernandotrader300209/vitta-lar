'use client'

import { useEffect, useState } from 'react'
import { createClient } from '@supabase/supabase-js'
import Link from 'next/link'

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
)

export default function Home() {
  const [imoveis, setImoveis] = useState<any[]>([])
  const [usuario, setUsuario] = useState<any>(null)

  useEffect(() => {
    // Busca os imóveis
    async function carregarImoveis() {
      const { data, error } = await supabase.from('properties').select('*')
      if (!error && data) setImoveis(data)
    }
    carregarImoveis()

    // Verifica se o usuário está logado
    supabase.auth.getUser().then(({ data }) => {
      setUsuario(data.user)
    })
  }, [])

  return (
    <main>
      <header className="topbar">
        <Link className="brand" href="/"><span className="brandIcon">⌂</span> VittaLar</Link>
        <nav><a href="#inicio">Início</a><a href="#comprar">Comprar</a><a href="#alugar">Alugar</a><a href="#sobre">Sobre</a></nav>
        
        {usuario ? (
          <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
             <span style={{ fontSize: '14px', color: '#666' }}>Olá, {usuario.email}</span>
             <Link href="/anunciar" className="ownerButton" style={{ textDecoration: 'none' }}>Anunciar imóvel</Link>
          </div>
        ) : (
          <Link href="/login" className="ownerButton" style={{ textDecoration: 'none' }}>Entrar / Anunciar</Link>
        )}
      </header>

      <section className="hero" id="inicio">
        <div className="heroContent">
          <p className="eyebrow">ENCONTRE SEU LUGAR</p>
          <h1>Seu próximo capítulo começa aqui.</h1>
          <p className="heroText">Encontre imóveis para comprar ou alugar, com contato direto com proprietários.</p>
          <form className="search" action="#destaques">
            <input aria-label="Localização" placeholder="Digite uma cidade, bairro ou região" />
            <select aria-label="Finalidade" defaultValue="todos">
              <option value="todos">Comprar ou alugar</option>
              <option value="venda">Comprar</option>
              <option value="aluguel">Alugar</option>
            </select>
            <button type="submit">Buscar imóveis</button>
          </form>
          <div className="trust"><span>✓ Anúncios moderados</span><span>✓ Contato direto</span><span>✓ Busca simples</span></div>
        </div>
      </section>

      <section className="listings" id="destaques">
        <div className="sectionHead">
          <div><p className="eyebrow">VITTALAR</p><h2>Imóveis em destaque</h2></div>
          <p>Imóveis cadastrados no banco</p>
        </div>
        
        {imoveis.length === 0 && (
          <p style={{ textAlign: 'center', width: '100%', padding: '40px', color: '#666' }}>
            Nenhum imóvel cadastrado ainda.
          </p>
        )}

        <div className="cards">
          {imoveis.map((imovel) => (
            <article className="card" key={imovel.id}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=900&q=80" alt={imovel.title} />
              <div className="cardBody">
                <span className="tag">{imovel.transaction}</span>
                <h3>{imovel.title}</h3>
                <strong>R$ {imovel.price}</strong>
                <p>{imovel.bedrooms} quartos · {imovel.bathrooms} banheiros · {imovel.parking} vagas</p>
                <small>⌖ {imovel.neighborhood} · {imovel.city}</small>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="owner" id="anunciar">
        <div><p className="eyebrow">É PROPRIETÁRIO?</p><h2>Anuncie seu imóvel na VittaLar</h2><p>Prepare seu anúncio e conecte-se com pessoas interessadas.</p></div>
        <a href="mailto:contato@vittalar.com.br">Quero anunciar</a>
      </section>

      <footer id="sobre"><a className="brand footerBrand" href="#">⌂ VittaLar</a><p>Seu próximo capítulo começa aqui.</p><small>Protótipo inicial · Imóveis e valores demonstrativos.</small></footer>
    </main>
  );
}
