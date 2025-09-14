import { Imagem, Logo, TextHeader } from "./styles";
import logo from "../../assets/images/logoEfood.svg";
import headerimg from "../../assets/images/fundoHero.svg";

const Header = () => (
  <Imagem style={{ backgroundImage: `url(${headerimg})` }}>
    <Logo src={logo} alt="efood" />
    <TextHeader>
      Viva experiências gastronômicas no conforto da sua casa
    </TextHeader>
  </Imagem>
);

export default Header;
