import styled from 'styled-components'
import { cores } from '../../styles'

export const Overlay = styled.div<{ $open: boolean }>`
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.75);
  display: ${({ $open }) => ($open ? 'block' : 'none')};
  z-index: 1000;
`

export const Panel = styled.aside`
  position: fixed;
  top: 0;
  right: 0;
  height: 100vh;
  width: 360px;
  background: ${cores.rose};
  z-index: 1001;
  padding: 16px;
  display: flex;
  flex-direction: column;
  gap: 12px;
`

export const Item = styled.div`
  background: ${cores.bege};
  color: ${cores.rose};
  border: 1px solid ${cores.rose};
  padding: 8px;
  display: grid;
  grid-template-columns: 72px 1fr 16px;
  gap: 10px;
  align-items: center;

  img { width: 72px; height: 54px; object-fit: cover; display: block; }

  strong { display: block; font-size: 14px; margin-bottom: 4px; }
  span { font-size: 12px; opacity: 0.9; }
  button { background: transparent; border: none; color: ${cores.rose}; cursor: pointer; font-size: 16px; }
`

export const TotalRow = styled.div`
  margin-top: auto;
  background: ${cores.bege};
  border: 1px solid ${cores.rose};
  color: ${cores.rose};
  padding: 8px 12px;
  display: flex;
  justify-content: space-between;
  font-weight: 700;
`

export const Checkout = styled.button`
  background: ${cores.branca};
  color: ${cores.rose};
  border: 1px solid ${cores.branca};
  padding: 10px 12px;
  font-weight: 700;
  cursor: pointer;
`

// Delivery step styles
export const Title = styled.h3`
  color: ${cores.branca};
  font-size: 20px;
  margin: 8px 0 12px;
`

export const Label = styled.label`
  color: ${cores.branca};
  font-weight: 700;
  font-size: 12px;
  margin: 8px 0 4px;
`

export const Input = styled.input`
  width: 100%;
  background: ${cores.fundo};
  border: none;
  padding: 10px 12px;
  color: ${cores.rose};
  outline: none;
`

export const Row = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;
`

export const Action = styled.button`
  width: 100%;
  background: ${cores.branca};
  color: ${cores.rose};
  border: 1px solid ${cores.branca};
  padding: 10px 12px;
  font-weight: 700;
  cursor: pointer;
  margin-top: 12px;
`

export const Ghost = styled(Action)`
  background: transparent;
  border-color: ${cores.branca};
  color: ${cores.branca};
`
