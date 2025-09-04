import styled from "styled-components";
import { cores } from "../../styles";
import fundoHero from "../../assets/images/fundoHero.svg";

export const HeaderHero = styled.header`
    height: 384px;
    background-color: ${cores.bege};
    background-image: url(${fundoHero});
    background-repeat: repeat;
    background-position: center;
    display: flex;
    align-items: center;
`;

export const Logo = styled.img`
    width: 125px;
    display: block;
    margin: 0 auto 120px;
`;

export const Title = styled.h1`
    font-size: 36px;
    line-height: 1.2;
    font-weight: 700;
    color: ${cores.rose};
    text-align: center;
    max-width: 740px;
    margin: 0 auto;
`;
