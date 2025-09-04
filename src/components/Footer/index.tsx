import { FooterWrapper, Logo, SocialList, SocialItem, Disclaimer } from './styles'
import logo from '../../assets/images/logoEfood.svg'
import instagram from '../../assets/images/instagram.svg'
import facebook from '../../assets/images/facebook.svg'
import twitter from '../../assets/images/twitter.svg'

const Footer = () => (
  <FooterWrapper>
    <div className="container">
      <Logo src={logo} alt="efood" />
      <SocialList>
        <SocialItem>
          <img src={instagram} alt="Instagram" />
        </SocialItem>
        <SocialItem>
          <img src={facebook} alt="Facebook" />
        </SocialItem>
        <SocialItem>
          <img src={twitter} alt="Twitter" />
        </SocialItem>
      </SocialList>
      <Disclaimer>
        A efood é uma plataforma para divulgação de estabelecimentos, a responsabilidade pela entrega, qualidade
        dos produtos é toda do estabelecimento contratado.
      </Disclaimer>
    </div>
  </FooterWrapper>
)

export default Footer

