import styled from 'styled-components'
import { cores } from '../../styles'

export const Backdrop = styled.div`
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.75);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 999;
  padding: 16px;
`

export const Box = styled.div`
  position: relative;
  background: ${cores.rose};
  color: ${cores.branca};
  max-width: 860px;
  width: 100%;
  padding: 24px;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.25);
`

export const Close = styled.button`
  position: absolute;
  top: 8px;
  right: 8px;
  background: transparent;
  border: none;
  color: ${cores.branca};
  font-size: 24px;
  line-height: 1;
  cursor: pointer;
`
