import { Outlet } from 'react-router-dom';
import { CookieBanner } from './components';

/* Sem barra de navegação nem rodapé: o cabeçalho de cada folha mostra só o número da página. */
export default function App() {
    return (
        <>
            <a className="skip-link" href="#conteudo">Pular para o conteúdo</a>
            <Outlet />
            <CookieBanner />
        </>
    );
}
