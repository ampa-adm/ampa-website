import { useInView } from '../hooks/useInView.js';

/* Marca-texto que passa pela frase quando ela está bem visível. */
export default function Highlight({ children, delay = 300 }) {
    const [ref, inView] = useInView({ threshold: 0.8, rootMargin: '0px 0px -15% 0px' });
    return (
        <mark
            ref={ref}
            className={`marker ${inView ? 'is-visible' : ''}`}
            style={{ transitionDelay: `${delay}ms` }}
        >
            {/* span próprio: a cor do texto varre junto com o fundo */}
            <span className="marker-text">{children}</span>
        </mark>
    );
}

