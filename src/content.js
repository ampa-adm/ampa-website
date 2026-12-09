/*
 * Conteúdo do documento, no formato de um trabalho acadêmico (ABNT),
 * escrito como pitch. Base: ampa-context/AMPA-FUTURO.md.
 *
 * pendente('...') marca um dado que ainda falta. Ele aparece em vermelho
 * na página, entre colchetes, até ser trocado pelo valor real (uma string).
 *
 * Não apresente como pronto o que ainda está em desenvolvimento
 * (IA, API oficial do WhatsApp): o AMPA-FUTURO.md descreve a versão final.
 */

export const pendente = (lembrete) => ({ pendente: lembrete });
export const isPendente = (v) => Boolean(v && typeof v === 'object' && 'pendente' in v);

export const site = {
    nome: 'AMPA – Aplicativo de Monitoramento para Pacientes Anticoagulados',
    url: 'https://www.ampa.app.br',
    email: 'contato@ampa.app.br',
    instagram: { usuario: '@ampa.app', url: 'https://www.instagram.com/ampa.app/' },
};

export const capa = {
    titulo: 'AMPA: Aplicativo de Monitoramento para Pacientes Anticoagulados',
    subtitulo: 'quando o cuidado deixa de ser um evento e passa a ser um processo',
    afiliacao: 'Universidade Federal de Uberlândia',
    orientacao: 'Conselheiras: Prof.ª Suely Amorim de Araújo (FAMED/UFU) e Prof.ª Márcia Freire de Oliveira (FAGEN/UFU)',
    natureza:
        'Apresentação do AMPA a hospitais, clínicas, operadoras de saúde e parceiros.',
    identificacao: [
        ['Origem', 'Universidade Federal de Uberlândia'],
        ['Parceiros', 'Enactus Brasil · Instituto Sabin · Sebrae'],
        ['Reconhecimentos', 'Vencedor da 1ª temporada 2026 do Sebrae Supernova · Finalista do edital Inspirando Cuidado 2026 (Instituto Sabin)'],
        ['Instagram', site.instagram.usuario],
        ['Contato', site.email],
    ],
    localAno: 'Uberlândia, 2026',
};

export const resumo = {
    texto:
        'Entre uma consulta e a próxima, o paciente anticoagulado passa semanas sozinho com um remédio que exige atenção diária. O AMPA (Aplicativo de Monitoramento para Pacientes Anticoagulados) ==preenche esses dias de silêncio==: aproxima paciente e equipe de saúde pelo WhatsApp e leva à consulta seguinte o que aconteceu no intervalo. Nascido na Universidade Federal de Uberlândia, o projeto venceu a 1ª temporada de 2026 do Sebrae Supernova e está entre os oito finalistas do edital Inspirando Cuidado 2026, do Instituto Sabin.',
    palavrasChave: ['anticoagulação', 'monitoramento remoto', 'saúde digital'],
};

/*
 * Seções numeradas, na ordem em que aparecem.
 * Blocos possíveis: string (parágrafo), { sub }, { quadro }, { lembrete }.
 * Num parágrafo, {quadro:id} vira "Quadro N", com N do quadro que tem esse id.
 * { partes: [...] } é um parágrafo com links: strings e { texto, href }.
 * ==frase== marca a frase com marca-texto animado ao rolar a página.
 *
 * Tom: um gostinho do AMPA, não um manual. Nada de detalhar fluxo,
 * arquitetura ou regras internas; isso fica para a demonstração.
 */
const fonte = 'Elaborado pelos autores (2026).';

export const secoes = [
    {
        id: 'silencio',
        titulo: 'Os dias de silêncio',
        blocos: [
            'A consulta termina. O paciente sai com uma nova dose de anticoagulante e um retorno marcado para dali a algumas semanas. No intervalo, uma dose esquecida ou um remédio novo bastam para desequilibrar o tratamento, e ==a complicação raramente avisa antes de aparecer==.',
            'Do outro lado, o profissional chega à consulta seguinte sem saber o que aconteceu nesses dias. ==São os dias de silêncio do tratamento.==',
        ],
    },
    {
        /* Única seção com citações: todas as referências da lista final são usadas aqui. */
        id: 'contexto',
        titulo: 'Contexto',
        blocos: [
            'O silêncio entre as consultas acontece em um cenário em que a anticoagulação é frequente, pouco utilizada por quem precisa dela e difícil de manter ao longo do tempo ({quadro:cenario}).',
            {
                quadro: {
                    id: 'cenario',
                    titulo: 'O cenário em números',
                    semQuebra: [2],
                    colunas: ['Dado', 'Valor', 'Fonte'],
                    linhas: [
                        ['Adultos brasileiros com fibrilação atrial, principal indicação de anticoagulação', 'Cerca de 1,5 milhão', 'Favarato (2021)'],
                        ['Pacientes com indicação que de fato usavam anticoagulante, em registro com 1.955 pacientes', '42,8%', 'Medei et al. (2024)'],
                        ['Pacientes ambulatoriais que interromperam o anticoagulante no último mês', '13,3%', 'Lima et al. (2022)'],
                        ['Internações por trombose venosa profunda em Uberlândia, de janeiro a setembro de 2024', '239, ou 26 por mês', 'Madeira (2024)'],
                        ['Pacientes do ambulatório de anticoagulação do HC-UFU que não aderiam ao tratamento', '1 em cada 4', 'Almeida Neto et al. (2016)'],
                    ],
                    fonte: 'Elaborado pelos autores (2026), com base nas fontes indicadas.',
                },
            },
            'No mesmo ambulatório do HC-UFU, 71,8% dos pacientes tinham renda de até um salário mínimo (Almeida Neto et al., 2016): para chegar a quem mais precisa, ==o acompanhamento tem de ser simples e de baixo custo==. E há sinais de que a tecnologia ajuda. Em um ensaio clínico em Ijuí (RS), ==pacientes apoiados por um aplicativo tiveram menos sangramentos em seis meses== (Moraes; Winkelmann; Colet, 2022).',
        ],
    },
    {
        id: 'ampa',
        titulo: 'O AMPA',
        blocos: [
            'O AMPA preenche esse intervalo. O paciente segue o tratamento pelo WhatsApp, que já usa todos os dias, e a equipe de saúde acompanha cada paciente de perto, mesmo a distância ({quadro:muda}).',
            {
                quadro: {
                    id: 'muda',
                    titulo: 'O que muda com o AMPA',
                    colunas: ['', 'Sem o AMPA', 'Com o AMPA'],
                    linhas: [
                        ['Paciente', 'Sozinho até a próxima consulta', 'Acompanhado no dia a dia'],
                        ['Equipe', 'Sem notícias do paciente em casa', 'Adesão e alertas em tempo real'],
                        ['Consulta', 'Começa do zero', 'Começa com o histórico do intervalo'],
                    ],
                    fonte,
                },
            },
            '==O cuidado deixa de ser um evento e passa a ser um processo.==',
        ],
    },
    {
        id: 'seguranca',
        titulo: 'Segurança em primeiro lugar',
        blocos: [
            'No AMPA, a tecnologia ajuda a entender o paciente, mas ==quem orienta é sempre o profissional de saúde==. Os dados de saúde recebem o cuidado que a Lei Geral de Proteção de Dados exige.',
        ],
    },
    {
        id: 'publico',
        titulo: 'Para quem',
        blocos: [
            'O AMPA começa pelos pacientes anticoagulados e já se estende a mulheres em uso de anticoncepcionais. É feito para hospitais, ambulatórios, clínicas de anticoagulação, operadoras de saúde e a rede pública. O próximo passo inclui hipertensão, diabetes e insuficiência cardíaca.',
        ],
    },
    {
        id: 'equipe',
        titulo: 'Quem faz',
        blocos: [
            'O AMPA nasceu na Universidade Federal de Uberlândia e reúne tecnologia, enfermagem e design. Em 2026, venceu a 1ª temporada do Sebrae Supernova e está entre os oito finalistas do edital Inspirando Cuidado, do Instituto Sabin ({quadro:equipe}).',
            {
                quadro: {
                    id: 'equipe',
                    titulo: 'Equipe do AMPA',
                    colunas: ['Nome', 'Função'],
                    linhas: [
                        ['Kauan Rodrigues Barros', 'Cofundador · Tecnologia'],
                        ['Erick Lucius Felix', 'Cofundador · Saúde'],
                        ['Ana Julia Oliveira', 'Design UX/UI'],
                        ['Eduardo Rosa', 'Desenvolvimento'],
                        ['Julia Vargas', 'Membro ativo'],
                        ['Vitor Oliveira', 'Membro ativo'],
                        ['Andressa Morais', 'Membro ativo'],
                        ['Mariana Salles', 'Membro ativo'],
                        ['Miguel Triques', 'Membro ativo'],
                        ['Márcia Freire de Oliveira', 'Conselheira · Professora de Gestão e Negócios (FAGEN/UFU)'],
                        ['Suely Amorim de Araújo', 'Conselheira · Professora de Enfermagem (FAMED/UFU)'],
                    ],
                    fonte,
                },
            },
        ],
    },
    {
        id: 'contato',
        titulo: 'Conheça o AMPA',
        blocos: [
            {
                partes: [
                    'Se você é paciente, profissional de saúde ou simplesmente tem curiosidade sobre o AMPA, vamos gostar de conversar e mostrar como ele funciona. Fale com a gente no Instagram, em ',
                    { texto: site.instagram.usuario, href: site.instagram.url },
                    ', ou pelo e-mail ',
                    { texto: site.email, href: `mailto:${site.email}` },
                    '.',
                ],
            },
        ],
    },
];

/* Ordem das folhas. O número da página é a posição na lista (a capa conta, mas não exibe). */
export const ordem = ['capa', 'resumo', 'sumario', ...secoes.map((s) => s.id), 'referencias'];
export const pagina = (id) => ordem.indexOf(id) + 1;

export const sumario = [
    ...secoes.map((s, i) => ({ id: s.id, numero: String(i + 1), titulo: s.titulo })),
    { id: 'referencias', numero: '', titulo: 'Referências' },
];

/*
 * Ordem alfabética, NBR 6023 (fonte: proposta-latex/main.tex).
 * Só entram aqui obras citadas na seção Contexto.
 * Títulos de periódicos em negrito via { b }.
 */
export const referencias = [
    {
        id: 'almeida-neto-2016',
        partes: [
            'ALMEIDA NETO, O. P.; CUNHA, C. M.; RODRIGUES, C. M.; RESENDE, T. C. Perfil clínico, adesão e satisfação terapêutica de pacientes em uso de anticoagulantes orais. ',
            { b: 'Revista de Atenção à Saúde' },
            ', São Caetano do Sul, v. 14, n. 47, p. 61-66, jan./mar. 2016. DOI: 10.13037/rbcs.vol14n47.3389.',
        ],
    },
    {
        id: 'favarato-2021',
        partes: [
            'FAVARATO, D. A população brasileira apresenta prevalência de fibrilação atrial semelhante à de países com rendas mais altas, e baixo uso de terapia anticoagulante. ',
            { b: 'Arquivos Brasileiros de Cardiologia' },
            ', v. 117, n. 3, p. 435-436, 2021. DOI: 10.36660/abc.20210562.',
        ],
    },
    {
        id: 'lima-2022',
        partes: [
            'LIMA, P. R. G.; GONÇALVES, G. M. S.; RODRIGUES, R. C. M.; OLIVEIRA-KUMAKURA, A. R. S. Fatores relacionados à adesão de pacientes ao uso de novos anticoagulantes orais. ',
            { b: 'Revista da Escola de Enfermagem da USP' },
            ', v. 56, e20210191, 2022. DOI: 10.1590/1980-220X-REEUSP-2021-0191.',
        ],
    },
    {
        id: 'madeira-2024',
        partes: [
            'MADEIRA, J. Trombose causa, em média, 26 internações por mês em Uberlândia. ',
            { b: 'Diário de Uberlândia' },
            ', Uberlândia, 8 dez. 2024. Disponível em: https://diariodeuberlandia.com.br/noticia/37063/trombose-causa-em-media-26-internacoes-por-mes-em-uberlandia. Acesso em: 4 dez. 2026.',
        ],
    },
    {
        id: 'medei-2024',
        partes: [
            'MEDEI, E. et al. Falta de uso de anticoagulantes em pacientes com fibrilação atrial e risco aumentado de eventos tromboembólicos de acordo com o sexo: insights de um estudo multicêntrico brasileiro. ',
            { b: 'Arquivos Brasileiros de Cardiologia' },
            ', v. 121, n. 9, 2024. DOI: 10.36660/abc.20240310.',
        ],
    },
    {
        id: 'moraes-2022',
        partes: [
            'MORAES, R. M.; WINKELMANN, E. R.; COLET, C. F. Use of a mobile application for the control of anticoagulation with warfarin: a cluster randomized controlled clinical trial – Ijuí/RS/Brazil. ',
            { b: 'Brazilian Journal of Pharmaceutical Sciences' },
            ', v. 58, e19153, 2022. DOI: 10.1590/s2175-97902022e19153.',
        ],
    },
];
