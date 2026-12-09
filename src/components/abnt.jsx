import styled from 'styled-components';
import { mq } from '../Theme.jsx';
import { isPendente } from '../content.js';

/*
 * Primitivas do documento no padrão ABNT (NBR 14724).
 * Margens de folha A4: 3 cm em cima e à esquerda, 2 cm embaixo e à direita.
 */

const SheetBox = styled.section`
    position: relative;
    max-width: 21cm;
    margin: 0 auto;
    padding: 3cm 2cm 2cm 3cm;

    /* Parágrafo: justificado, recuo de 1,25 cm, sem espaço extra entre parágrafos */
    p {
        text-align: justify;
        text-indent: 1.25cm;
        hyphens: auto;
    }

    /* Em telas estreitas o justificado abre buracos entre palavras: alinha à esquerda */
    ${mq.sm} {
        padding: 64px 20px 48px;
        p { text-align: left; }
    }

    @media print {
        min-height: 29.7cm;
        break-after: page;
    }
`;

const PageNumber = styled.span`
    position: absolute;
    top: 2cm;
    right: 2cm;
    font-size: 10pt;
    color: ${({ theme }) => theme.colors.ink};

    ${mq.sm} { top: 24px; right: 20px; }
`;

/* Folha. A capa conta na numeração, mas não exibe o número. */
export function Sheet({ id, page, showNumber = true, children, ...rest }) {
    return (
        <SheetBox id={id} {...rest}>
            {showNumber && page && <PageNumber aria-label={`Página ${page}`}>{page}</PageNumber>}
            {children}
        </SheetBox>
    );
}

/* Seção primária: 14 pt, negrito, caixa alta, número + título */
const H2 = styled.h2`
    margin-bottom: 1.5em;
    font-size: 14pt;
    font-weight: 700;
    line-height: 1.3;
    text-transform: uppercase;
    text-align: ${({ $center }) => ($center ? 'center' : 'left')};
`;

export function SectionTitle({ numero, children, id }) {
    return (
        <H2 id={id}>
            {numero && <span>{numero} </span>}
            {children}
        </H2>
    );
}

/* Títulos sem indicativo numérico (Resumo, Sumário, Referências): centralizados */
export function CenteredTitle({ children, id }) {
    return <H2 id={id} $center>{children}</H2>;
}

/* Subseção: 12 pt, negrito */
export const Subsection = styled.h3`
    margin: 1.5em 0 0.25em;
    font-size: 12pt;
    font-weight: 700;
    line-height: 1.5;
`;

/* Lembrete de dado pendente, em vermelho, até ser preenchido */
const Reminder = styled.span`
    color: ${({ theme }) => theme.colors.reminder};
`;

export function Value({ v }) {
    if (isPendente(v)) return <Reminder>[{v.pendente}]</Reminder>;
    return v;
}

export const ReminderNote = styled.p.attrs({ role: 'note' })`
    && { text-indent: 0; text-align: left; }
    margin-top: 1em;
    font-size: 10pt;
    color: ${({ theme }) => theme.colors.reminder};
`;

/* Ilustração (quadro, tabela ou figura): título acima, fonte abaixo, 10 pt cinza */
const Illustration = styled.figure`
    margin: 1.5em 0;

    .caption, .source, .note {
        font-size: 10pt;
        line-height: 1.3;
        color: ${({ theme }) => theme.colors.gray};
    }
    .caption { margin-bottom: 6px; }
    .source { margin-top: 6px; }
    .note { margin-top: 2px; }

    .scroll { overflow-x: auto; }
`;

export function Figure({ kind, n, title, source, note, children }) {
    return (
        <Illustration aria-labelledby={title ? `${kind}-${n}` : undefined}>
            {title && <div className="caption" id={`${kind}-${n}`}>{kind} {n} – {title}</div>}
            {children}
            {source && <div className="source">Fonte: {source}</div>}
            {note && <div className="note">Nota: {note}</div>}
        </Illustration>
    );
}

const Table = styled.table`
    width: 100%;
    border-collapse: collapse;
    border-top: 1px solid ${({ theme }) => theme.colors.ink};
    border-bottom: 1px solid ${({ theme }) => theme.colors.ink};
    font-size: 11pt;
    line-height: 1.4;

    th, td {
        padding: 6px 12px 6px 0;
        text-align: left;
        vertical-align: top;
    }
    th { font-weight: 700; border-bottom: 1px solid ${({ theme }) => theme.colors.ink}; }
    tbody tr + tr td { border-top: 1px solid ${({ theme }) => theme.colors.rule}; }
    /* colunas curtas marcadas em quadro.semQuebra não quebram linha (exceto no mobile) */
    .nw { white-space: nowrap; }

    ${mq.sm} { .nw { white-space: normal; } }
`;

/*
 * Quadro: linhas é uma lista de linhas; cada célula pode ser string ou pendente().
 * semQuebra: índices de colunas que não quebram linha (padrão: a primeira).
 */
export function Quadro({ n, quadro, kind = 'Quadro' }) {
    const semQuebra = quadro.semQuebra ?? [0];
    const nw = (j) => (semQuebra.includes(j) ? 'nw' : undefined);
    return (
        <Figure kind={kind} n={n} title={quadro.titulo} source={quadro.fonte}>
            <div className="scroll">
                <Table>
                    {quadro.colunas && (
                        <thead>
                            <tr>
                                {quadro.colunas.map((c, j) => (
                                    <th key={j} scope="col" className={nw(j)}>{c}</th>
                                ))}
                            </tr>
                        </thead>
                    )}
                    <tbody>
                        {quadro.linhas.map((linha, i) => (
                            <tr key={i}>
                                {linha.map((cel, j) => <td key={j} className={nw(j)}><Value v={cel} /></td>)}
                            </tr>
                        ))}
                    </tbody>
                </Table>
            </div>
        </Figure>
    );
}
