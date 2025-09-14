
export type ApiCardapio = {
  foto: string
  preco: number
  id: number
  nome: string
  descricao: string
  porcao: string
}

export type ApiRestaurant = {
  id: number
  titulo: string
  destacado: boolean
  tipo: string
  avaliacao: number
  descricao: string
  capa: string
  cardapio: ApiCardapio[]
}

const REMOTE = 'https://ebac-fake-api.vercel.app/api/efood/restaurantes'

export async function fetchRestaurants(): Promise<ApiRestaurant[]> {
  try {
    const res = await fetch(REMOTE)
    if (!res.ok) throw new Error('Falha ao buscar restaurantes')
    return (await res.json()) as ApiRestaurant[]
  } catch (e) {
    // Propaga o erro para que a UI trate adequadamente, sem usar mocks locais
    throw e
  }
}

export async function fetchRestaurantById(id: string | number): Promise<ApiRestaurant | undefined> {
  const list = await fetchRestaurants()
  return list.find((r) => String(r.id) === String(id))
}
