import { useEffect, useState } from 'react'
import Header from '../../components/Header'
import RestaurantGrid from '../../components/RestaurantGrid'
import Footer from '../../components/Footer'
import { fetchRestaurants, type ApiRestaurant } from '../../services/efood'

const Home = () => {
  const [items, setItems] = useState<ApiRestaurant[]>([])
  useEffect(() => {
    fetchRestaurants().then(setItems).catch(console.error)
  }, [])

  const mapped = items.map((r) => ({
    id: r.id,
    name: r.titulo,
    description: r.descricao,
    rating: r.avaliacao,
    image: r.capa,
    tags: [r.tipo, ...(r.destacado ? ['Destaque da semana'] : [])]
  }))

  return (
    <>
      <Header />
      <RestaurantGrid items={mapped as any} />
      <Footer />
    </>
  )
}

export default Home
