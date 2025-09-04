import { ReactNode, useEffect } from 'react'
import { Backdrop, Box, Close } from './styles'

type Props = {
  isOpen: boolean
  onClose: () => void
  children: ReactNode
}

const Modal = ({ isOpen, onClose, children }: Props) => {
  useEffect(() => {
    if (!isOpen) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [isOpen, onClose])

  if (!isOpen) return null
  return (
    <Backdrop onClick={onClose}>
      <Box onClick={(e) => e.stopPropagation()}>
        <Close aria-label="Fechar" onClick={onClose}>
          ×
        </Close>
        {children}
      </Box>
    </Backdrop>
  )
}

export default Modal

