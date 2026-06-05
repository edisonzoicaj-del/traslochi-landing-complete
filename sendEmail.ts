import { Resend } from 'resend';
import type { PreventivoInput } from '@/lib/schemas';

const resend = new Resend(process.env.RESEND_API_KEY);

function escapeHtml(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#039;');
}

export async function sendPreventivoEmail(data: PreventivoInput): Promise<void> {
  const from = process.env.RESEND_FROM_EMAIL;
  const to = process.env.RESEND_TO_EMAIL;

  if (!from || !to) {
    throw new Error('RESEND_FROM_EMAIL o RESEND_TO_EMAIL mancanti');
  }

  const rows: Array<[string, string]> = [
    ['Nome', data.nome],
    ['Telefono', data.telefono],
    ['Email', data.email || 'Non indicata'],
    ['Partenza', data.cittaPartenza],
    ['Destinazione', data.cittaDestinazione],
    ['Piano partenza', data.pianoPartenza],
    ['Piano destinazione', data.pianoDestinazione],
    ['Data desiderata', data.dataTrasloco],
    ['Dimensione', data.dimensione],
    ['Note', data.note || 'Nessuna nota'],
    ['Foto', data.fileNames?.join(', ') || 'Nessuna foto caricata']
  ];

  const htmlRows = rows.map(([label, value]) => `
    <tr>
      <td style="padding:12px;border-bottom:1px solid #e2e8f0;font-weight:700;color:#0B1F3A;">${escapeHtml(label)}</td>
      <td style="padding:12px;border-bottom:1px solid #e2e8f0;color:#334155;">${escapeHtml(value)}</td>
    </tr>
  `).join('');

  await resend.emails.send({
    from,
    to,
    subject: `Nuovo preventivo trasloco da ${data.nome}`,
    html: `
      <div style="font-family:Arial,sans-serif;background:#f8fafc;padding:32px;">
        <div style="max-width:680px;margin:auto;background:#ffffff;border-radius:20px;overflow:hidden;border:1px solid #e2e8f0;">
          <div style="background:#0B1F3A;color:#ffffff;padding:28px;">
            <h1 style="margin:0;font-size:24px;">Nuova richiesta preventivo</h1>
            <p style="margin:8px 0 0;color:#cbd5e1;">Landing page Traslochi Modena Bologna</p>
          </div>
          <table style="width:100%;border-collapse:collapse;">${htmlRows}</table>
          <div style="padding:24px;background:#E8F3FB;color:#0B1F3A;">
            <strong>Azione consigliata:</strong> richiamare il cliente entro 2 ore.
          </div>
        </div>
      </div>
    `
  });
}
