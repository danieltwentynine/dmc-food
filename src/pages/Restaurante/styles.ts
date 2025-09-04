import styled from 'styled-components'
import { Link } from 'react-router-dom'
import { cores } from '../../styles'
import fundoHero from '../../assets/images/fundoHero.svg'

export const TopHeader = styled.header`
  background-color: ${cores.bege};
  background-image: url(${fundoHero});
  background-repeat: repeat;
  background-position: center;
  padding: 24px 0 16px;
`

export const TopBar = styled.div`
  position: relative;
  min-height: 64px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  color: ${cores.rose};
  font-weight: 700;
`

export const TopText = styled.span`
  color: ${cores.rose};
`

export const TopLogo = styled.img`
  position: absolute;
  left: 50%;
  transform: translateX(-50%);
  width: 125px;
`

export const TopLink = styled(Link)`
  color: ${cores.rose};
  font-weight: 700;
  text-decoration: none;
`

export const TopCartButton = styled.button`
  color: ${cores.rose};
  background: transparent;
  border: none;
  font-weight: 700;
  cursor: pointer;
`

export const Banner = styled.section<{ $image: string }>`
  position: relative;
  width: 100vw;
  left: 50%;
  right: 50%;
  margin-left: -50vw;
  margin-right: -50vw;

  background: ${cores.bege};
  background-image: ${({ $image }) => `url(${$image})`};
  background-size: cover;
  background-position: center;
  height: 280px;
  display: flex;
  align-items: flex-end;

  &::after {
    content: '';
    position: absolute;
    inset: 0;
    background: rgba(0, 0, 0, 0.3);
  }
`

export const BannerContent = styled.div`
  position: relative;
  z-index: 1;
  padding: 24px 0 32px;
`

export const Badge = styled.span`
  display: inline-block;
  background: rgba(0, 0, 0, 0.4);
  color: ${cores.branca};
  padding: 6px 10px;
  font-weight: 700;
  margin-bottom: 8px;
`

export const BannerTitle = styled.h2`
  color: ${cores.branca};
  text-shadow: 0 2px 6px rgba(0, 0, 0, 0.5);
  font-size: 28px;
  font-weight: 700;
`

export const Products = styled.section`
  display: grid;
  grid-template-columns: 1fr;
  gap: 24px;
  padding: 32px 0 48px;

  @media (min-width: 900px) {
    grid-template-columns: repeat(3, 1fr);
  }
`

export const ProductCard = styled.article`
  background: ${cores.branca};
  border: 1px solid ${cores.rose};
`

export const ProductImage = styled.img`
  width: 100%;
  height: auto;
  display: block;
`

export const ProductBody = styled.div`
  padding: 12px;
`

export const ProductTitle = styled.h3`
  color: ${cores.rose};
  font-size: 16px;
  font-weight: 700;
  margin-bottom: 8px;
`

export const ProductDesc = styled.p`
  color: rgba(230, 103, 103, 0.9);
  font-size: 14px;
  line-height: 20px;
  margin-bottom: 12px;
`

export const ProductButton = styled.button`
  background: ${cores.rose};
  border: 1px solid ${cores.rose};
  color: ${cores.branca};
  font-weight: 700;
  padding: 8px 12px;
  width: 100%;
  cursor: pointer;
`
