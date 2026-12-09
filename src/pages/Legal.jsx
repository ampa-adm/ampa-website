import { site } from '../content.js';
import { Sheet, CenteredTitle, Value, ReminderNote } from '../components/abnt.jsx';

/*
 * Texto provisório. Substitua pela versão revisada por advogado: dados
 * coletados, finalidade, base legal (LGPD, arts. 7º e 11), encarregado (DPO)
 * e direitos do titular.
 */
const pages = {
    privacidade: {
        title: 'Política de Privacidade',
        body: [
            'Este site não coleta dados pessoais por formulário. O contato com a equipe é feito pelo Instagram ou por e-mail.',
            'Cookies de medição só são ativados se o visitante aceitar no aviso exibido na primeira visita.',
        ],
    },
    termos: {
        title: 'Termos de Uso',
        body: ['O AMPA não substitui avaliação, diagnóstico ou tratamento por profissional de saúde.'],
    },
};

export default function Legal({ kind }) {
    const page = pages[kind];
    return (
        <main id="conteudo">
            <Sheet aria-labelledby="t-legal">
                <CenteredTitle id="t-legal">{page.title}</CenteredTitle>
                {page.body.map((p) => <p key={p}>{p}</p>)}
                {kind === 'privacidade' && (
                    <p>Para exercer os direitos de titular previstos na LGPD, escreva para <Value v={site.email} />.</p>
                )}
                <ReminderNote>[substituir pelo texto revisado pela assessoria jurídica]</ReminderNote>
                <p style={{ textIndent: 0, marginTop: '2em' }}><a href="/">Voltar ao documento</a></p>
            </Sheet>
        </main>
    );
}
