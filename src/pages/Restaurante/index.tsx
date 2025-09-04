import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import Footer from '../../components/Footer'
import logo from '../../assets/images/logoEfood.svg'
import Modal from '../../components/Modal'
import { useCart } from '../../contexts/CartContext'
import CartDrawer from '../../components/CartDrawer'
import { fetchRestaurantById, type ApiRestaurant } from '../../services/efood'
import {
  Banner,
  BannerContent,
  BannerTitle,
  Badge,
  TopHeader,
  TopBar,
  TopLink,
  TopLogo,
  TopCartButton,
  Products,
  ProductCard,
  ProductImage,
  ProductBody,
  ProductTitle,
  ProductDesc,
  ProductButton
} from './styles'

type Param = { id: string }

const RestaurantPage = () => {
  const params = useParams<Param>()
  const id = params.id ?? ''
  const [restaurant, setRestaurant] = useState<ApiRestaurant | null>(null)
  useEffect(() => {
    if (id) fetchRestaurantById(id).then((r) => r && setRestaurant(r))
  }, [id])

  const cuisine = restaurant?.tipo

  const { addItem, count } = useCart()

  type Product = { id: number; name: string; description: string; image: string; price: number }
  const [selected, setSelected] = useState<Product | null>(null)
  const [cartOpen, setCartOpen] = useState(false)

  const items: Product[] = (restaurant?.cardapio || []).map((c) => ({
    id: c.id,
    name: c.nome,
    description: `${c.descricao} Serve: ${c.porcao}.`,
    image: c.foto,
    price: c.preco
  }))

  return (
    <>
      <TopHeader>
        <div className="container">
          <TopBar>
            <TopLink to="/">Restaurantes</TopLink>
            <TopLogo src={logo} alt="efood" />
            <TopCartButton onClick={() => setCartOpen(true)}>
              {count} produto(s) no carrinho
            </TopCartButton>
          </TopBar>
        </div>
      </TopHeader>
      <Banner $image={restaurant?.capa || ''}>
        <div className="container">
          <BannerContent>
            {cuisine && <Badge>{cuisine}</Badge>}
            <BannerTitle>{restaurant?.titulo || ''}</BannerTitle>
          </BannerContent>
        </div>
      </Banner>

      <Products className="container">
        {items.map((p) => (
          <ProductCard key={p.id}>
            <ProductImage src={p.image} alt={p.name} />
            <ProductBody>
              <ProductTitle>{p.name}</ProductTitle>
              <ProductDesc>{p.description}</ProductDesc>
              <ProductButton type="button" onClick={() => setSelected(p)}>
                Comprar produto
              </ProductButton>
            </ProductBody>
          </ProductCard>
        ))}
      </Products>

      <Modal isOpen={!!selected} onClose={() => setSelected(null)}>
        {selected && (
          <div style={{ display: 'grid', gridTemplateColumns: '260px 1fr', gap: 24 }}>
            <img src={selected.image} alt={selected.name} style={{ width: '100%', height: 'auto' }} />
            <div>
              <h3 style={{ color: '#fff', margin: '0 0 8px' }}>{selected.name}</h3>
              <p style={{ color: '#fff', opacity: 0.95, margin: '0 0 12px', lineHeight: '20px' }}>
                {selected.description} Serve: de 2 a 3 pessoas.
              </p>
              <button
                onClick={() => {
                  addItem({ id: selected.id, name: selected.name, price: selected.price, image: selected.image })
                  setSelected(null)
                }}
                style={{
                  background: '#fff',
                  color: '#E66767',
                  border: '1px solid #E66767',
                  fontWeight: 700,
                  padding: '8px 12px'
                }}
              >
                {`Adicionar ao carrinho - ${new Intl.NumberFormat('pt-BR', {
                  style: 'currency',
                  currency: 'BRL'
                }).format(selected.price)}`}
              </button>
            </div>
          </div>
        )}
      </Modal>
      <CartDrawer open={cartOpen} onClose={() => setCartOpen(false)} />
      <Footer />
    </>
  )
}

export default RestaurantPage
