import styled from 'styled-components'
import { cores } from '../../styles'

export const FooterWrapper = styled.footer`
  background: ${cores.bege};
  padding: 64px 0 48px;
  text-align: center;
`

export const Logo = styled.img`
  width: 125px;
  display: block;
  margin: 0 auto 24px;
`

export const SocialList = styled.ul`
  display: flex;
  justify-content: center;
  gap: 16px;
  margin: 0 0 24px;
`

export const SocialItem = styled.li`
  width: 24px;
  height: 24px;
  img {
    width: 100%;
    height: 100%;
    display: block;
  }
`

export const Disclaimer = styled.p`
  max-width: 720px;
  margin: 0 auto;
  color: ${cores.rose};
  opacity: 0.9;
  font-size: 12px;
  line-height: 18px;
`

