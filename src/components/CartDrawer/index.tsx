import { Fragment, useEffect, useMemo, useState } from 'react'
import { useCart } from '../../contexts/CartContext'
import { Overlay, Panel, Item, TotalRow, Checkout, Title, Label, Input, Row, Action, Ghost } from './styles'
import pizzaImg from '../../assets/images/pizza.png'

type Props = {
  open: boolean
  onClose: () => void
}

const CartDrawer = ({ open, onClose }: Props) => {
  const { items, removeItem, clear } = useCart()
  const total = useMemo(() => items.reduce((sum, i) => sum + i.price, 0), [items])
  const [step, setStep] = useState<'cart' | 'delivery' | 'payment' | 'success'>('cart')
  const [orderId, setOrderId] = useState<string>('')

  useEffect(() => {
    if (!open) setStep('cart')
  }, [open])

  // lock scroll when open so overlay covers the entire viewport experience
  useEffect(() => {
    if (open) {
      const prev = document.body.style.overflow
      document.body.style.overflow = 'hidden'
      return () => {
        document.body.style.overflow = prev
      }
    }
  }, [open])

  return (
    <Fragment>
      <Overlay $open={open} onClick={onClose} />
      {open && (
        <Panel>
          {step === 'cart' ? (
            <>
              {items.map((i, idx) => (
                <Item key={`${i.id}-${idx}`}>
                  <img src={i.image || pizzaImg} alt={i.name} />
                  <div>
                    <strong>{i.name}</strong>
                    <span>
                      {new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(i.price)}
                    </span>
                  </div>
                  <button aria-label="Remover" onClick={() => removeItem(idx)}>
                    ×
                  </button>
                </Item>
              ))}

              <TotalRow>
                <span>Valor total</span>
                <span>
                  {new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(total)}
                </span>
              </TotalRow>
              <Checkout onClick={() => setStep('delivery')}>Continuar com a entrega</Checkout>
            </>
          ) : step === 'delivery' ? (
            <>
              <Title>Entrega</Title>
              <div>
                <Label>Quem irá receber</Label>
                <Input placeholder="João Paulo de Souza" />
              </div>
              <div>
                <Label>Endereço</Label>
                <Input placeholder="Rua, número, bairro" />
              </div>
              <div>
                <Label>Cidade</Label>
                <Input placeholder="São Paulo" />
              </div>
              <Row>
                <div>
                  <Label>CEP</Label>
                  <Input placeholder="00000-000" />
                </div>
                <div>
                  <Label>Número</Label>
                  <Input placeholder="123" />
                </div>
              </Row>
              <div>
                <Label>Complemento (opcional)</Label>
                <Input placeholder="Apto, bloco..." />
              </div>
              <Action onClick={() => setStep('payment')}>Continuar com o pagamento</Action>
              <Ghost onClick={() => setStep('cart')}>Voltar para o carrinho</Ghost>
            </>
          ) : step === 'payment' ? (
            <>
              <Title>
                Pagamento - Valor a pagar{' '}
                {new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(total)}
              </Title>
              <div>
                <Label>Nome no cartão</Label>
                <Input placeholder="João Paulo de Souza" />
              </div>
              <Row>
                <div>
                  <Label>Número do cartão</Label>
                  <Input placeholder="0000 0000 0000 0000" />
                </div>
                <div>
                  <Label>CVV</Label>
                  <Input placeholder="123" />
                </div>
              </Row>
              <Row>
                <div>
                  <Label>Mês de vencimento</Label>
                  <Input placeholder="04" />
                </div>
                <div>
                  <Label>Ano de vencimento</Label>
                  <Input placeholder="2027" />
                </div>
              </Row>
              <Action
                onClick={() => {
                  setOrderId(String(Date.now()).slice(-6))
                  setStep('success')
                }}
              >
                Finalizar pagamento
              </Action>
              <Ghost onClick={() => setStep('delivery')}>Voltar para a edição de endereço</Ghost>
            </>
          ) : (
            <>
              <Title>Pedido realizado - {orderId}</Title>
              <p style={{ color: '#fff', lineHeight: '20px' }}>
                Estamos felizes em informar que seu pedido já está em processo de preparação e, em breve, será
                entregue no endereço fornecido.
                <br />
                <br />
                Ressaltamos que nossos entregadores não estão autorizados a realizar cobranças extras. Mantenha as
                mãos higienizadas após o recebimento para a segurança de todos.
                <br />
                <br />
                Esperamos que desfrute de uma deliciosa experiência gastronômica. Bom apetite!
              </p>
              <Action
                onClick={() => {
                  clear()
                  onClose()
                }}
              >
                Concluir
              </Action>
            </>
          )}
        </Panel>
      )}
    </Fragment>
  )
}

export default CartDrawer
