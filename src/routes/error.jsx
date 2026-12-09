import { Sheet, CenteredTitle } from '../components/abnt.jsx';

export default function ErrorPage() {
    return (
        <main>
            <Sheet>
                <CenteredTitle>Página não encontrada</CenteredTitle>
                <p style={{ textAlign: 'center', textIndent: 0 }}>
                    Erro 404. <a href="/">Voltar ao documento</a>.
                </p>
            </Sheet>
        </main>
    );
}
