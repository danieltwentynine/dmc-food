import { useDispatch, useSelector } from "react-redux";
import fundoImg from "../../assets/images/fundoHero.svg";
import logo from "../../assets/images/logoEfood.svg";

import {
  Imagem,
  Text,
  Banner,
  TextBanner,
  RestaurantName,
  Cart,
} from "./styles";
// using global .container class from GlobalCss
import { Link, useParams } from "react-router-dom";
import { open } from "../../store/reducers/Cart";
import {
  useGetCardapioQuery,
  useGetRestauranteQuery,
} from "../../services/api";
import type { RootReducer } from "../../store/index";

type Props = {
  tipo: string;
  titulo: string;
  capa: string;
};

export default function HeaderPerfil({ tipo, titulo, capa }: Props) {
  const { id } = useParams();
  const dispatch = useDispatch();
  const abreCart = () => dispatch(open());
  const { items } = useSelector((state: RootReducer) => state.cart);

  const { data: restaurante } = useGetRestauranteQuery(id!);
  return (
    <>
      <Imagem style={{ backgroundImage: `url(${fundoImg})` }}>
        <Text>Restaurantes</Text>
        <Link to="/">
          <img src={logo} alt="Efood" />
        </Link>
        <Cart onClick={abreCart}>{items.length} produto(s) no carrinho</Cart>
      </Imagem>
      <Banner
        style={{
          backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.3), rgba(0, 0, 0, 0.4)), url(${restaurante?.capa})`,
        }}
      >
        <div className="container">
          <TextBanner>{restaurante?.tipo}</TextBanner>
          <RestaurantName>{restaurante?.titulo}</RestaurantName>
        </div>
      </Banner>
    </>
  );
}
