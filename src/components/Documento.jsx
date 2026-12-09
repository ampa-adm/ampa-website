import styled from 'styled-components';
import { mq } from '../Theme.jsx';
import {
    pagina, capa, resumo, sumario, secoes, referencias,
} from '../content.js';
import {
    Sheet, SectionTitle, CenteredTitle, Subsection, Value, ReminderNote, Quadro,
} from './abnt.jsx';
import Reveal from './Reveal.jsx';
import { marcar } from '../lib/marcar.jsx';

/* ---------- Capa ---------- */

const CoverBox = styled.header`
    display: flex;
    flex-direction: column;
    gap: 40px;
    min-height: calc(29.7cm - 5cm);

    h1 { font-size: 24pt; font-weight: 400; line-height: 1.25; }
    .sub { margin-top: 8px; font-size: 14pt; font-style: italic; line-height: 1.4; }

    .meta { color: ${({ theme }) => theme.colors.gray}; }
    .meta p, .natureza { text-align: left; text-indent: 0; }

    .natureza { max-width: 30em; }

    .local { margin-top: auto; color: ${({ theme }) => theme.colors.gray}; }

    ${mq.sm} {
        min-height: 0;
        gap: 32px;
        h1 { font-size: 20pt; }
        .sub { font-size: 12pt; }
    }
`;

export function Capa() {
    return (
        <Sheet id="capa" page={pagina('capa')} showNumber={false}>
            <CoverBox>
                <Reveal>
                    <h1>{capa.titulo}</h1>
                    <p className="sub" style={{ textIndent: 0, textAlign: 'left' }}>{capa.subtitulo}</p>
                </Reveal>
                <Reveal className="meta" delay={150}>
                    {capa.autores && <p><Value v={capa.autores} /></p>}
                    <p>{capa.afiliacao}</p>
                    <p><Value v={capa.orientacao} /></p>
                </Reveal>
                <Reveal as="p" className="natureza" delay={300}>{capa.natureza}</Reveal>
                {/* Tabela de identificação: elemento da capa, sem numeração de ilustração */}
                <Reveal delay={450}>
                    <Quadro quadro={{ colunas: ['Item', 'Descrição'], linhas: capa.identificacao }} />
                </Reveal>
                <Reveal as="p" className="local" style={{ textIndent: 0, textAlign: 'left' }}>{capa.localAno}</Reveal>
            </CoverBox>
        </Sheet>
    );
}

/* ---------- Resumo ---------- */

export function Resumo() {
    return (
        <Sheet id="resumo" page={pagina('resumo')} aria-labelledby="t-resumo">
            <CenteredTitle id="t-resumo">Resumo</CenteredTitle>
            {/* Resumo em parágrafo único, sem recuo, espaço simples (NBR 6028) */}
            <Reveal as="p" style={{ textIndent: 0, lineHeight: 1.5 }}>{marcar(resumo.texto)}</Reveal>
            <Reveal as="p" style={{ textIndent: 0, marginTop: '1.5em' }}>
                <b>Palavras-chave:</b> {resumo.palavrasChave.join('; ')}.
            </Reveal>
        </Sheet>
    );
}

/* ---------- Sumário ---------- */

const Toc = styled.ol`
    list-style: none;

    a {
        display: grid;
        grid-template-columns: 2em 1fr auto;
        gap: 8px;
        min-height: 44px;
        align-items: center;
        text-decoration: none;
    }
    a:hover .t { text-decoration: underline; }
    .primary { text-transform: uppercase; font-weight: 700; }
`;

export function Sumario() {
    return (
        <Sheet id="sumario" page={pagina('sumario')} aria-labelledby="t-sumario">
            <CenteredTitle id="t-sumario">Sumário</CenteredTitle>
            <nav aria-labelledby="t-sumario">
                <Toc>
                    {sumario.map((s, i) => (
                        <Reveal as="li" key={s.id} delay={i * 60}>
                            <a href={`#${s.id}`}>
                                <span>{s.numero}</span>
                                <span className="t primary">{s.titulo}</span>
                                <span>{pagina(s.id)}</span>
                            </a>
                        </Reveal>
                    ))}
                </Toc>
            </nav>
        </Sheet>
    );
}

/* ---------- Seções ---------- */

/*
 * Cada seção é montada a partir de `secoes` em content.js.
 * Quadros e figuras são numerados na ordem em que aparecem no documento.
 */
function numerar() {
    /* 1ª passada: número de cada quadro com id, para as remissões no texto */
    const ids = {};
    let n = 0;
    secoes.forEach((s) => s.blocos.forEach((b) => {
        if (b && typeof b === 'object' && b.quadro) {
            n += 1;
            if (b.quadro.id) ids[b.quadro.id] = n;
        }
    }));
    const remissao = (texto) =>
        texto.replace(/\{quadro:([\w-]+)\}/g, (_, id) => `Quadro ${ids[id] ?? '?'}`);

    let q = 0;
    let f = 0;
    return secoes.map((s) => {
        let sub = 0;
        return s.blocos.map((b) => {
            /* strings têm .sub (String.prototype.sub): trate parágrafos primeiro */
            if (typeof b === 'string') return remissao(b);
            if (b && b.quadro) return { ...b, n: ++q };
            if (b && b.figura) return { ...b, n: ++f };
            if (b && b.sub) return { ...b, n: ++sub };
            return b;
        });
    });
}

function Bloco({ bloco, secaoNumero }) {
    if (typeof bloco === 'string') return <Reveal as="p">{marcar(bloco)}</Reveal>;
    if (bloco.partes) {
        return (
            <Reveal as="p">
                {bloco.partes.map((parte, i) =>
                    typeof parte === 'string'
                        ? <span key={i}>{marcar(parte)}</span>
                        : <a key={i} href={parte.href} {...(parte.href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>{parte.texto}</a>,
                )}
            </Reveal>
        );
    }
    if (bloco.sub) return <Reveal><Subsection>{secaoNumero}.{bloco.n} {bloco.sub}</Subsection></Reveal>;
    if (bloco.quadro) return <Reveal><Quadro n={bloco.n} quadro={bloco.quadro} /></Reveal>;
    if (bloco.lembrete) return <Reveal><ReminderNote><Value v={bloco.lembrete} /></ReminderNote></Reveal>;
    return null;
}

export function Secoes() {
    const blocosNumerados = numerar();
    return secoes.map((s, i) => {
        const numero = String(i + 1);
        return (
            <Sheet key={s.id} id={s.id} page={pagina(s.id)} aria-labelledby={`t-${s.id}`}>
                <Reveal>
                    <SectionTitle id={`t-${s.id}`} numero={numero}>{s.titulo}</SectionTitle>
                </Reveal>
                {blocosNumerados[i].map((b, k) => (
                    <Bloco key={k} bloco={b} secaoNumero={numero} />
                ))}
            </Sheet>
        );
    });
}

/* ---------- Referências ---------- */

const RefList = styled.ol`
    list-style: none;

    /* alinhadas à esquerda, espaço simples, uma linha em branco entre elas */
    li { text-align: left; line-height: 1.15; overflow-wrap: anywhere; }
    li + li { margin-top: 1.15em; }
`;

export function Referencias() {
    const ordenadas = [...referencias].sort((a, b) =>
        String(a.partes[0]).localeCompare(String(b.partes[0]), 'pt-BR'),
    );
    return (
        <Sheet id="referencias" page={pagina('referencias')} aria-labelledby="t-referencias">
            <CenteredTitle id="t-referencias">Referências</CenteredTitle>
            <RefList>
                {ordenadas.map((r) => (
                    <Reveal as="li" key={r.id}>
                        {r.partes.map((parte, i) =>
                            typeof parte === 'string' ? parte : <b key={i}>{parte.b}</b>,
                        )}
                    </Reveal>
                ))}
            </RefList>
        </Sheet>
    );
}
