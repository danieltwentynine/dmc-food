import { HeaderHero, Logo, Title } from "./styles"
import logo from "../../assets/images/logoEfood.svg";

const Header = () => (
    <HeaderHero>
        <div className="container">
        <Logo src={logo} alt="efood" />
        <Title>Viva experiências gastronômicas no conforto da sua casa</Title>
        </div>
    </HeaderHero>
)

export default Header
