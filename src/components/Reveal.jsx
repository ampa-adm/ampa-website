import { useInView } from '../hooks/useInView.js';

/* Surge em fade, subindo um pouco, quando entra na tela. */
export default function Reveal({ children, delay = 0, as: Tag = 'div', className = '', style, ...rest }) {
    const [ref, inView] = useInView({ threshold: 0.15, rootMargin: '0px 0px -40px 0px' });
    return (
        <Tag
            ref={ref}
            className={`reveal ${inView ? 'is-visible' : ''} ${className}`.trim()}
            style={{ ...style, transitionDelay: delay ? `${delay}ms` : undefined }}
            {...rest}
        >
            {children}
        </Tag>
    );
}
