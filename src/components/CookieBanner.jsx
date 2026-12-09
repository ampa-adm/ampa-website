import { useEffect, useState } from 'react';
import styled from 'styled-components';
import { mq } from '../Theme.jsx';
import { getConsent, setConsent } from '../lib/track.js';

/* Aviso de cookies: não bloqueia a página; recusar é tão fácil quanto aceitar. */
const Bar = styled.div`
    position: fixed;
    left: 0;
    right: 0;
    bottom: 0;
    z-index: 60;
    background: ${({ theme }) => theme.colors.paper};
    border-top: 1px solid ${({ theme }) => theme.colors.ink};

    .inner {
        display: flex;
        align-items: center;
        gap: 16px 24px;
        max-width: 21cm;
        margin: 0 auto;
        padding: 12px 2cm 12px 3cm;
        font-size: 10pt;
        line-height: 1.4;
    }
    .inner p { flex: 1; }

    button {
        min-height: 44px;
        padding: 6px 14px;
        border: 1px solid ${({ theme }) => theme.colors.ink};
        background: transparent;
        color: inherit;
        font-size: 10pt;
        cursor: pointer;
    }
    button:hover { background: ${({ theme }) => theme.colors.ink}; color: ${({ theme }) => theme.colors.paper}; }

    ${mq.sm} {
        .inner { flex-wrap: wrap; padding: 12px 20px; }
        .inner p { flex-basis: 100%; }
    }
`;

export default function CookieBanner() {
    const [visible, setVisible] = useState(false);

    useEffect(() => {
        setVisible(!getConsent());
    }, []);

    if (!visible) return null;

    const choose = (value) => {
        setConsent(value);
        setVisible(false);
    };

    return (
        <Bar role="region" aria-label="Aviso de cookies" className="no-print">
            <div className="inner">
                <p>
                    Este site usa cookies de medição apenas com a sua permissão.{' '}
                    <a href="/privacidade">Política de Privacidade</a>.
                </p>
                <button type="button" onClick={() => choose('declined')}>Recusar</button>
                <button type="button" onClick={() => choose('accepted')}>Aceitar</button>
            </div>
        </Bar>
    );
}
