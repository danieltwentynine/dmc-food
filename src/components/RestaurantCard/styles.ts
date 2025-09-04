import styled, { css } from 'styled-components'
import { Link } from 'react-router-dom'
import { cores } from '../../styles'
import star from '../../assets/images/star.svg'

export const Card = styled.article`
  background: ${cores.branca};
  border: 1px solid ${cores.rose};
  overflow: hidden;
`

export const ImageBox = styled.div`
  position: relative;
  width: 100%;
  img {
    display: block;
    width: 100%;
    height: auto;
  }
`

export const TagBar = styled.div`
  position: absolute;
  top: 16px;
  right: 16px;
  display: flex;
  gap: 8px;
`

export const Tag = styled.span`
  background: ${cores.rose};
  color: ${cores.branca};
  font-size: 12px;
  font-weight: 700;
  padding: 4px 8px;
`

export const Body = styled.div`
  padding: 16px;
`

export const TitleRow = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 8px;
`

export const Title = styled.h3`
  font-size: 18px;
  font-weight: 700;
  color: ${cores.rose};
`

export const Rating = styled.div<{ value: number }>`
  ${({ value }) => css`
    position: relative;
    padding-right: 20px;
    color: ${cores.rose};
    font-weight: 700;
    &::after {
      content: '';
      position: absolute;
      right: 0;
      top: 50%;
      transform: translateY(-50%);
      width: 16px;
      height: 16px;
      background: url(${star}) center/contain no-repeat;
    }
    &::before {
      content: '${value.toFixed(1)}';
    }
  `}
`

export const Description = styled.p`
  color: rgba(230, 103, 103, 0.9);
  font-size: 14px;
  line-height: 20px;
  margin: 16px 0;
`

export const Action = styled.button`
  background: ${cores.rose};
  border: 1px solid ${cores.rose};
  color: ${cores.branca};
  font-weight: 700;
  padding: 8px 12px;
  cursor: pointer;
`

export const ActionLink = styled(Link)`
  display: inline-block;
  background: ${cores.rose};
  border: 1px solid ${cores.rose};
  color: ${cores.branca};
  font-weight: 700;
  padding: 8px 12px;
  cursor: pointer;
`
