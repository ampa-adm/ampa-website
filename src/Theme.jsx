export const theme = {
    colors: {
        ink: '#111111', // texto
        gray: '#555555', // legendas, fontes, notas e metadados da capa
        rule: '#D9D9D9', // só linhas internas de tabelas
        paper: '#FFFFFF',
        reminder: '#C00000', // lembretes de dados pendentes (temporário)
        marker: '#EA736E', // marca-texto das frases em destaque
        markerText: '#F5F1EC', // texto sobre o marca-texto
    },
    // Uma só família. Charter quando instalada (macOS); Charis SIL, derivada da Charter, carregada da web.
    font: "Charter, 'Bitstream Charter', 'Charis SIL', 'Sitka Text', Cambria, Georgia, serif",
};

export const mq = {
    md: '@media (max-width: 900px)',
    sm: '@media (max-width: 600px)',
};
