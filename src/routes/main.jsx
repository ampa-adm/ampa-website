import { Capa, Resumo, Sumario, Secoes, Referencias } from '../components';

/* As seções numeradas vêm de `secoes` em content.js, na ordem de lá. */
export default function Home() {
    return (
        <main id="conteudo">
            <Capa />
            <Resumo />
            <Sumario />
            <Secoes />
            <Referencias />
        </main>
    );
}
