import { createGlobalStyle } from 'styled-components';

export const GlobalStyle = createGlobalStyle`
    *, *::before, *::after {
        margin: 0;
        padding: 0;
        box-sizing: border-box;
    }

    html { -webkit-text-size-adjust: 100%; }

    body {
        background: ${({ theme }) => theme.colors.paper};
        color: ${({ theme }) => theme.colors.ink};
        font-family: ${({ theme }) => theme.font};
        font-size: 12pt;
        line-height: 1.5;
        font-kerning: normal;
        -webkit-font-smoothing: antialiased;
    }

    h1, h2, h3, h4, button, input, textarea, select { font-family: inherit; }

    a {
        color: inherit;
        text-decoration: underline;
        text-decoration-thickness: 1px;
        text-underline-offset: 0.15em;
    }

    :focus-visible {
        outline: 2px solid ${({ theme }) => theme.colors.ink};
        outline-offset: 2px;
    }

    .visually-hidden {
        position: absolute !important;
        width: 1px; height: 1px;
        overflow: hidden;
        clip: rect(0 0 0 0);
        white-space: nowrap;
    }

    .skip-link {
        position: absolute;
        left: 16px;
        top: -100px;
        z-index: 100;
        padding: 8px 12px;
        background: ${({ theme }) => theme.colors.paper};
        border: 1px solid ${({ theme }) => theme.colors.ink};
    }
    .skip-link:focus { top: 12px; }

    /* ---------- Animações ao rolar (ver Reveal.jsx e Highlight.jsx) ---------- */

    .reveal {
        opacity: 0;
        transform: translateY(24px);
        transition: opacity 0.8s ease, transform 0.8s ease;
    }
    .reveal.is-visible {
        opacity: 1;
        transform: none;
    }

    /*
     * O fundo e a cor do texto usam a mesma duração, curva e atraso,
     * então a borda do marca-texto e a troca de cor andam juntas.
     */
    .marker {
        color: inherit;
        background-color: transparent;
        background-image: linear-gradient(${({ theme }) => theme.colors.marker}, ${({ theme }) => theme.colors.marker});
        background-repeat: no-repeat;
        background-position: 0 100%;
        background-size: 0% 100%;
        transition: background-size 0.8s cubic-bezier(0.65, 0, 0.35, 1);
        /* frases que quebram em várias linhas: cada linha ganha seu pedaço do traço */
        -webkit-box-decoration-break: clone;
        box-decoration-break: clone;
        padding: 0 2px;
    }
    .marker.is-visible { background-size: 100% 100%; }

    /*
     * Texto pintado por um degradê com corte seco (claro | escuro), com o dobro da largura.
     * Mover o degradê da direita para a esquerda leva o corte da borda esquerda à direita.
     */
    .marker-text {
        -webkit-text-fill-color: transparent;
        background-image: linear-gradient(to right,
            ${({ theme }) => theme.colors.markerText} 50%,
            ${({ theme }) => theme.colors.ink} 50%);
        background-repeat: no-repeat;
        background-size: 200% 100%;
        background-position: 100% 0;
        -webkit-background-clip: text;
        background-clip: text;
        -webkit-box-decoration-break: clone;
        box-decoration-break: clone;
        transition: background-position 0.8s cubic-bezier(0.65, 0, 0.35, 1);
        transition-delay: inherit;
    }
    .marker.is-visible .marker-text { background-position: 0 0; }

    @media (prefers-reduced-motion: reduce) {
        .reveal, .marker, .marker-text { transition: none; }
        .reveal { opacity: 1; transform: none; }
        .marker { background-size: 100% 100%; }
        .marker-text { background-position: 0 0; }
    }

    @page { size: A4; margin: 0; }
    @media print {
        .no-print { display: none !important; }
        .reveal { opacity: 1; transform: none; transition: none; }
        /* fundos podem não ser impressos: força o marca-texto e usa cor de texto comum */
        .marker {
            background-size: 100% 100%;
            transition: none;
            -webkit-print-color-adjust: exact;
            print-color-adjust: exact;
        }
        .marker-text {
            background: none;
            -webkit-text-fill-color: ${({ theme }) => theme.colors.markerText};
        }
    }
`;
