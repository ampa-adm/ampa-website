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

    @page { size: A4; margin: 0; }
    @media print {
        .no-print { display: none !important; }
    }
`;
