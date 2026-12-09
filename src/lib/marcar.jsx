import Highlight from '../components/Highlight.jsx';

/*
 * Converte "texto ==frase marcada== texto" em nós com <Highlight>.
 * Usado nos textos de content.js.
 */
export function marcar(texto) {
    if (typeof texto !== 'string' || !texto.includes('==')) return texto;
    return texto.split(/==(.+?)==/g).map((parte, i) =>
        i % 2 === 1 ? <Highlight key={i}>{parte}</Highlight> : parte,
    );
}
