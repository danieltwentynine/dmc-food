import { useEffect, useState } from 'react'
import Header from '../../components/Header'
import RestaurantGrid from '../../components/RestaurantGrid'
import Footer from '../../components/Footer'
import { fetchRestaurants, type ApiRestaurant } from '../../services/efood'
import type { Restaurant } from '../../components/RestaurantCard'

const Home = () => {
  const [items, setItems] = useState<ApiRestaurant[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  useEffect(() => {
    fetchRestaurants()
      .then(setItems)
      .catch((e) => setError(e instanceof Error ? e.message : 'Erro ao carregar'))
      .finally(() => setLoading(false))
  }, [])

  const capitalize = (s: string) => (s.length ? s[0].toUpperCase() + s.slice(1) : s)

  const mapped: Restaurant[] = items.map((r) => ({
    id: r.id,
    name: r.titulo,
    description: r.descricao,
    rating: r.avaliacao,
    image: r.capa,
    tags: [capitalize(r.tipo), ...(r.destacado ? ['Destaque da semana'] : [])]
  }))

  return (
    <>
      <Header />
      {loading && (
        <div className="container" style={{ margin: '40px 0 64px' }}>
          Carregando restaurantes...
        </div>
      )}
      {!loading && error && (
        <div className="container" style={{ margin: '40px 0 64px', color: '#E66767', fontWeight: 700 }}>
          {`Erro ao carregar restaurantes: ${error}`}
        </div>
      )}
      {!loading && !error && <RestaurantGrid items={mapped} />}
      <Footer />
    </>
  )
}

export default Home
