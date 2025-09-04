import { createGlobalStyle } from "styled-components";

export const cores = {
    rose: "#E66767",
    branca: "#FFFFFF",
    fundo: "#FFF8F2",
    bege: "#FFEBD9"
};

export const GlobalCss = createGlobalStyle`
    * {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
    font-family: Roboto, sans-serif;
    list-style: none;
    text-decoration: none;
    }

    body {
        background-color: ${cores.fundo};
        color: ${cores.rose}
    }

    .container {
        max-width: 1024px;
        width: 100%;
        margin: 0 auto;
    }
`;