import type { PreventivoInput } from '@/lib/schemas';

export async function sendWhatsAppNotification(data: PreventivoInput): Promise<void> {
  const phone = process.env.WHATSAPP_NUMBER;
  const apiKey = process.env.CALLMEBOT_API_KEY;

  if (!phone || !apiKey) {
    throw new Error('WHATSAPP_NUMBER o CALLMEBOT_API_KEY mancanti');
  }

  const message = [
    '🚚 Nuova richiesta preventivo trasloco',
    '',
    `Nome: ${data.nome}`,
    `Telefono: ${data.telefono}`,
    `Email: ${data.email || 'Non indicata'}`,
    `Da: ${data.cittaPartenza}`,
    `A: ${data.cittaDestinazione}`,
    `Piano partenza: ${data.pianoPartenza}`,
    `Piano destinazione: ${data.pianoDestinazione}`,
    `Data: ${data.dataTrasloco}`,
    `Dimensione: ${data.dimensione}`,
    `Note: ${data.note || 'Nessuna'}`
  ].join('\n');

  const url = new URL('https://api.callmebot.com/whatsapp.php');
  url.searchParams.set('phone', phone);
  url.searchParams.set('text', message);
  url.searchParams.set('apikey', apiKey);

  const response = await fetch(url.toString(), { method: 'GET', cache: 'no-store' });

  if (!response.ok) {
    throw new Error(`Errore CallMeBot: ${response.status}`);
  }
}
