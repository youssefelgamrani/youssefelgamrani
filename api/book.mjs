// Vercel Function (Node.js Fluid Compute): receives booking requests and sends email + .ics invite via Resend.
const escHtml = s => String(s || '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const escIcs = s => String(s || '').replace(/\\/g, '\\\\').replace(/\n/g, '\\n').replace(/,/g, '\\,').replace(/;/g, '\\;');
const pad2 = n => String(n).padStart(2, '0');

function toIcsStamp(date) {
  return (
    date.getUTCFullYear() +
    pad2(date.getUTCMonth() + 1) +
    pad2(date.getUTCDate()) +
    'T' +
    pad2(date.getUTCHours()) +
    pad2(date.getUTCMinutes()) +
    pad2(date.getUTCSeconds()) +
    'Z'
  );
}

function buildIcs({ uid, startIso, summary, description, organizerEmail, attendeeEmail, attendeeName }) {
  const start = new Date(startIso);
  if (Number.isNaN(start.getTime())) return null;
  const end = new Date(start.getTime() + 30 * 60 * 1000);
  const lines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Youssef El Gamrani//Portfolio Booking//FR',
    'CALSCALE:GREGORIAN',
    'METHOD:REQUEST',
    'BEGIN:VEVENT',
    `UID:${uid}@youssefelgamrani.com`,
    `DTSTAMP:${toIcsStamp(new Date())}`,
    `DTSTART:${toIcsStamp(start)}`,
    `DTEND:${toIcsStamp(end)}`,
    `SUMMARY:${escIcs(summary)}`,
    `DESCRIPTION:${escIcs(description)}`,
    `ORGANIZER;CN=Youssef El Gamrani:mailto:${organizerEmail}`,
    `ATTENDEE;CN=${escIcs(attendeeName)};RSVP=TRUE:mailto:${attendeeEmail}`,
    'END:VEVENT',
    'END:VCALENDAR'
  ];
  return lines.join('\r\n');
}

async function sendResend(apiKey, payload) {
  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${apiKey}`,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(payload)
  });
  const body = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(`Resend ${res.status}: ${body.message || body.name || 'unknown error'}`);
  }
  return body;
}

export async function POST(request) {
  try {
    const data = await request.json().catch(() => null);
    if (!data || typeof data !== 'object') {
      return Response.json({ ok: false, error: 'invalid_json' }, { status: 400 });
    }

    // Honeypot anti-spam: quietly pretend success
    if (data.website && String(data.website).trim() !== '') {
      return Response.json({ ok: true });
    }

    const name = String(data.name || '').trim().slice(0, 120);
    const email = String(data.email || '').trim().slice(0, 160);
    const phone = String(data.phone || '').trim().slice(0, 40);
    const notes = String(data.notes || '').trim().slice(0, 1200);
    const date = String(data.date || '').trim();
    const time = String(data.time || '').trim();
    const dateLabel = String(data.dateLabel || date).trim().slice(0, 80);
    const startIso = String(data.startIso || '').trim();
    const tz = String(data.tz || 'Africa/Casablanca').trim().slice(0, 64);
    const want = String(data.want || 'Consultation IA').trim().slice(0, 80);
    const whom = String(data.whom || 'Équipe').trim().slice(0, 80);
    const lang = data.lang === 'en' ? 'en' : 'fr';

    if (name.length < 2) {
      return Response.json({ ok: false, error: 'invalid_name' }, { status: 400 });
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return Response.json({ ok: false, error: 'invalid_email' }, { status: 400 });
    }
    if (phone.replace(/\D/g, '').length < 6) {
      return Response.json({ ok: false, error: 'invalid_phone' }, { status: 400 });
    }
    if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || !/^\d{2}:\d{2}$/.test(time)) {
      return Response.json({ ok: false, error: 'invalid_slot' }, { status: 400 });
    }

    const apiKey = process.env.RESEND_API_KEY;
    const toEmail = process.env.BOOKING_TO_EMAIL || 'gamraniyoussef@gmail.com';
    const fromEmail = process.env.RESEND_FROM || 'Youssef Portfolio <onboarding@resend.dev>';

    if (!apiKey) {
      console.error('[api/book] Missing RESEND_API_KEY environment variable');
      return Response.json({ ok: false, error: 'not_configured' }, { status: 503 });
    }

    const cleanDigits = phone.replace(/[^\d]/g, '');
    const waLink = cleanDigits.length >= 8 ? `https://wa.me/${cleanDigits}` : null;
    const uid = `rdv-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
    const summary = `Appel 30 min — ${name} (${want})`;
    const desc = [
      `Besoin : ${want} pour ${whom}`,
      `Nom : ${name}`,
      `Email : ${email}`,
      `Téléphone : ${phone}`,
      `Date : ${dateLabel} à ${time} (${tz})`,
      notes ? `Note : ${notes}` : ''
    ].filter(Boolean).join('\n');

    const ics = startIso
      ? buildIcs({
          uid,
          startIso,
          summary,
          description: desc,
          organizerEmail: toEmail,
          attendeeEmail: email,
          attendeeName: name
        })
      : null;

    const attachments = ics
      ? [{ filename: `rdv-youssef-${date}.ics`, content: Buffer.from(ics, 'utf8').toString('base64') }]
      : [];

    const ownerHtml = `
      <div style="font-family:Inter,Arial,sans-serif;max-width:580px;margin:0 auto;color:#15114A;line-height:1.5">
        <div style="background:#2B35F0;color:#fff;padding:24px 28px;border-radius:16px 16px 0 0">
          <div style="font-size:13px;font-weight:700;letter-spacing:.06em;text-transform:uppercase;color:#FFB81C">Nouveau rendez-vous · youssefelgamrani.com</div>
          <h1 style="margin:8px 0 0;font-size:24px;line-height:1.2">${escHtml(want)} — ${escHtml(whom)}</h1>
        </div>
        <div style="background:#FFF3E2;padding:24px 28px;border-radius:0 0 16px 16px;border:1px solid #e7dccb;border-top:0">
          <table style="width:100%;border-collapse:collapse;font-size:15px">
            <tr><td style="padding:8px 0;color:#555;width:130px"><strong>Date &amp; heure</strong></td><td style="padding:8px 0"><strong>${escHtml(dateLabel)} à ${escHtml(time)}</strong> <span style="color:#555">(${escHtml(tz)})</span></td></tr>
            <tr><td style="padding:8px 0;color:#555"><strong>Nom</strong></td><td style="padding:8px 0">${escHtml(name)}</td></tr>
            <tr><td style="padding:8px 0;color:#555"><strong>Email</strong></td><td style="padding:8px 0"><a href="mailto:${escHtml(email)}" style="color:#2B35F0">${escHtml(email)}</a></td></tr>
            <tr><td style="padding:8px 0;color:#555"><strong>Téléphone</strong></td><td style="padding:8px 0"><a href="tel:${escHtml(phone)}" style="color:#2B35F0">${escHtml(phone)}</a>${waLink ? ` · <a href="${waLink}" style="color:#008770">WhatsApp ↗</a>` : ''}</td></tr>
            <tr><td style="padding:8px 0;color:#555"><strong>Langue</strong></td><td style="padding:8px 0">${lang.toUpperCase()}</td></tr>
            ${notes ? `<tr><td style="padding:8px 0;color:#555;vertical-align:top"><strong>Message</strong></td><td style="padding:8px 0;white-space:pre-line">${escHtml(notes)}</td></tr>` : ''}
          </table>
        </div>
      </div>
    `;

    await sendResend(apiKey, {
      from: fromEmail,
      to: [toEmail],
      reply_to: email,
      subject: `[RDV] ${name} · ${dateLabel} ${time} (${want})`,
      html: ownerHtml,
      text: desc,
      attachments
    });

    // Send confirmation email to the visitor when using a verified custom sender domain (not Resend's sandbox address)
    if (!fromEmail.includes('onboarding@resend.dev')) {
      const isEn = lang === 'en';
      const guestHtml = `
        <div style="font-family:Inter,Arial,sans-serif;max-width:560px;margin:0 auto;color:#15114A;line-height:1.55">
          <div style="background:#2B35F0;color:#fff;padding:24px 28px;border-radius:16px 16px 0 0">
            <h1 style="margin:0;font-size:22px">${isEn ? 'Your 30-min call request is confirmed' : 'Votre demande de rendez-vous est bien reçue'}</h1>
          </div>
          <div style="background:#FFF3E2;padding:24px 28px;border-radius:0 0 16px 16px">
            <p style="margin-top:0">${isEn ? `Hi ${escHtml(name)},` : `Bonjour ${escHtml(name)},`}</p>
            <p>${isEn
              ? `Thanks for reaching out. I received your request for <strong>${escHtml(want)}</strong> (${escHtml(whom)}) on <strong>${escHtml(dateLabel)} at ${escHtml(time)}</strong> (${escHtml(tz)}).`
              : `Merci pour votre demande. J'ai bien noté notre échange de 30 min concernant <strong>${escHtml(want)}</strong> (${escHtml(whom)}) le <strong>${escHtml(dateLabel)} à ${escHtml(time)}</strong> (${escHtml(tz)}).`
            }</p>
            <p>${isEn
              ? 'I will confirm the meeting link shortly by email or phone. The calendar invite (.ics) is attached.'
              : 'Je vous confirme très vite le lien de visio par email ou téléphone. L’invitation agenda (.ics) est jointe à ce message.'
            }</p>
            <p style="margin-bottom:0"><strong>Youssef El Gamrani</strong><br>AI Engineer &amp; AI Architect — Casablanca<br><a href="https://www.youssefelgamrani.com" style="color:#2B35F0">youssefelgamrani.com</a></p>
          </div>
        </div>
      `;
      try {
        await sendResend(apiKey, {
          from: fromEmail,
          to: [email],
          reply_to: toEmail,
          subject: isEn
            ? `Call request confirmed — ${dateLabel} at ${time} (Youssef El Gamrani)`
            : `Demande confirmée — ${dateLabel} à ${time} (Youssef El Gamrani)`,
          html: guestHtml,
          attachments
        });
      } catch (guestErr) {
        console.error('[api/book] Guest confirmation email failed:', guestErr);
      }
    }

    return Response.json({ ok: true, id: uid });
  } catch (err) {
    console.error('[api/book] Booking error:', err);
    return Response.json({ ok: false, error: 'send_failed' }, { status: 500 });
  }
}
