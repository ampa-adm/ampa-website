import { capa } from '../content.js';
import { Sheet, Figure } from '../components/abnt.jsx';

export default function QRCode() {
    const url = window.location.origin;
    const qr = `https://api.qrserver.com/v1/create-qr-code/?size=300x300&data=${encodeURIComponent(url)}`;

    return (
        <main id="conteudo">
            <Sheet>
                <h1 style={{ fontSize: '24pt', fontWeight: 400, lineHeight: 1.25 }}>{capa.titulo}</h1>
                <p style={{ textIndent: 0, textAlign: 'left', fontStyle: 'italic', fontSize: '14pt', marginTop: 8 }}>
                    {capa.subtitulo}
                </p>
                <Figure kind="Figura" n={1} title="Endereço do documento em QR Code" source={url}>
                    <img src={qr} alt={`QR Code com o endereço ${url}`} width="240" height="240" style={{ display: 'block' }} />
                </Figure>
                <p style={{ textIndent: 0 }}><a href="/">Ler o documento completo</a></p>
            </Sheet>
        </main>
    );
}
