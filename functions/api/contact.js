import { checkRateLimits } from '../_lib/rateLimit.js';

const LOGO_PATH = '/images/project-logo.png';

const SIGNATURE_COPY = {
  nl: {
    subtitle: 'Initiatiefnemer PROJECT 15/70 | Actie voor Save the Children',
    footer: 'Ondersteund door Fortuna Financial Group',
  },
  en: {
    subtitle: 'Initiator PROJECT 15/70 | Cycling for Save the Children',
    footer: 'Supported by Fortuna Financial Group',
  },
  es: {
    subtitle: 'Impulsor PROJECT 15/70 | Acción por Save the Children',
    footer: 'Con el apoyo de Fortuna Financial Group',
  },
};

function baseUrl(env) {
  return (env.PUBLIC_URL || 'https://project1570.pages.dev').replace(/\/$/, '');
}

function logoUrl(env) {
  return `${baseUrl(env)}${LOGO_PATH}`;
}

function escapeHtml(text) {
  return String(text)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function plainTextSignature(lang, env) {
  const s = SIGNATURE_COPY[lang] || SIGNATURE_COPY.nl;
  const site = baseUrl(env).replace(/^https?:\/\//, '');
  return `Raoul "Terro" Struyf
${s.subtitle}
E: info@project1570.org | sponsoring@project1570.org
W: ${site}
T: +32 495 779 109
${s.footer}`;
}

function htmlSignature(lang, env) {
  const s = SIGNATURE_COPY[lang] || SIGNATURE_COPY.nl;
  const site = escapeHtml(baseUrl(env).replace(/^https?:\/\//, ''));
  const siteHref = escapeHtml(baseUrl(env));
  return `<table role="presentation" cellspacing="0" cellpadding="0" border="0" style="width:100%;max-width:600px;border-collapse:collapse;margin-top:24px;">
  <tr>
    <td style="background-color:#111111;border-radius:12px;padding:18px 20px;border:1px solid rgba(255,255,255,0.08);">
      <table role="presentation" cellspacing="0" cellpadding="0" border="0" style="border-collapse:collapse;">
        <tr>
          <td style="vertical-align:middle;padding-right:18px;">
            <img src="${logoUrl(env)}" alt="Project 15/70" width="110" height="110" style="display:block;background-color:#000000;border-radius:50%;border:0;">
          </td>
          <td style="vertical-align:middle;font-family:Roboto,Arial,Helvetica,sans-serif;color:#f4f4f5;line-height:1.5;">
            <p style="margin:0 0 2px;font-size:18px;font-weight:700;color:#ffffff;">Raoul &quot;Terro&quot; Struyf</p>
            <p style="margin:0 0 10px;font-size:12px;font-style:italic;color:#a1a1aa;border-bottom:1px solid rgba(255,255,255,0.15);padding-bottom:8px;">${escapeHtml(s.subtitle)}</p>
            <p style="margin:0;font-size:13px;color:#f4f4f5;">E: <a href="mailto:info@project1570.org" style="color:#f4f4f5;text-decoration:underline;">info@project1570.org</a> | <a href="mailto:sponsoring@project1570.org" style="color:#f4f4f5;text-decoration:underline;">sponsoring@project1570.org</a></p>
            <p style="margin:2px 0 0;font-size:13px;color:#f4f4f5;">W: <a href="${siteHref}" style="color:#f4f4f5;text-decoration:underline;">${site}</a></p>
            <p style="margin:2px 0 0;font-size:13px;color:#f4f4f5;">T: <a href="tel:+32495779109" style="color:#f4f4f5;text-decoration:underline;">+32 495 779 109</a></p>
            <p style="margin:10px 0 0;font-size:12px;font-style:italic;color:#a1a1aa;">${escapeHtml(s.footer)}</p>
          </td>
        </tr>
      </table>
    </td>
  </tr>
</table>`;
}

function textToHtml(text) {
  if (!text) return '';
  const paragraphs = escapeHtml(text).split(/\n\n/).map((p) => p.replace(/\n/g, '<br>'));
  return paragraphs.map((p) => `<p style="margin:0 0 12px;font-size:15px;line-height:1.6;color:#f4f4f5;">${p}</p>`).join('');
}

function emailWrapper(htmlBody, env) {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width,initial-scale=1">
  <title>Project 15/70</title>
</head>
<body style="margin:0;padding:0;background-color:#0c0c0d;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" bgcolor="#0c0c0d">
    <tr>
      <td style="padding:24px 16px;">
        <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="max-width:600px;margin:0 auto;">
          <tr>
            <td>
              ${htmlBody}
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;
}

function buildSponsorText(template, contact, displayPackage, lang, env) {
  const body = template.body
    .replace(/\[Contact Person\]/g, contact)
    .replace(/\[Selected Package\]/g, displayPackage);
  return `${body}\n\n${plainTextSignature(lang, env)}`;
}

function buildSponsorHtml(template, contact, displayPackage, lang, env) {
  const body = template.body
    .replace(/\[Contact Person\]/g, contact)
    .replace(/\[Selected Package\]/g, displayPackage);
  const content = textToHtml(body) + htmlSignature(lang, env);
  return emailWrapper(content, env);
}

const SPONSOR_TEMPLATES = {
  nl: {
    subject: 'Bevestiging aanmelding sponsorpakket – Project 15/70',
    body: `Beste [Contact Person],\n\nHartelijk dank voor uw interesse in een van de zakelijke sponsorpakketten voor ons project ter ondersteuning van Save the Children. Geweldig dat uw bedrijf samen met ons grenzen wil verleggen voor kinderen wereldwijd!\n\nMet deze e-mail bevestigen wij de ontvangst van uw aanmelding voor het [Selected Package].\n\nHoe verloopt het proces nu verder?\nAangezien dit een volledig non-profit initiatief is, ontvangen wij zelf geen gelden. Om uw sponsoring definitief te maken en uw logo op onze website te plaatsen, kunt u de gekozen investering rechtstreeks overmaken aan Save the Children via de officielle donatielink op onze homepage.\n\nZodra uw donatie is voldaan, kunt u reageren op deze e-mail met uw bedrijfslogo (als vector- of PNG-bestand) en de gewenste hyperlink voor de website. Wij zorgen er dan voor dat uw bedrijf de verdiende plek op onze pagina krijgt!\n\nHeeft u in de tussentijd nog vragen? Reageer dan gerust op deze e-mail.`,
  },
  en: {
    subject: 'Confirmation of sponsorship package application – Project 15/70',
    body: `Dear [Contact Person],\n\nThank you very much for your interest in one of our corporate sponsorship packages supporting Save the Children. It is wonderful that your company wants to join us in pushing boundaries for children worldwide!\n\nWith this email, we confirm the receipt of your application for the [Selected Package].\n\nHow does the process work from here?\nAs this is a fully non-profit initiative, we do not collect any funds ourselves. To finalize your sponsorship and feature your logo on our website, you can transfer your chosen investment directly to Save the Children using the official donation link on our homepage.\n\nOnce your donation is completed, please reply to this email with your company logo (as a vector or PNG file) and your preferred website hyperlink. We will then ensure your company receives its well-deserved spot on our page!\n\nIf you have any questions in the meantime, please feel free to reply to this email.`,
  },
  es: {
    subject: 'Confirmación de solicitud de paquete de patrocinio – Project 15/70',
    body: `Estimado/a [Contact Person],\n\nMuchas gracias por su interés en uno de nuestros paquetes de patrocinio corporativo para nuestro proyecto en apoyo a Save the Children. ¡Es fantástico que su empresa quiera unirse a nosotros para superar límites por los niños de todo el mundo!\n\nPor medio de este correo electrónico, confirmamos la recepción de su solicitud para el [Selected Package].\n\n¿Cómo continúa el proceso a partir de ahora?\nDado que se trata de una iniciativa totalmente sin fines de lucro, nosotros no recibimos ningún fondo. Para hacer efectivo su patrocinio y colocar su logotipo en nuestro sitio web, puede transferir la inversión elegida directamente a Save the Children a través del enlace oficial de donación en nuestra página de inicio.\n\nUna vez realizada su donación, puede responder a este correo electrónico adjuntando el logotipo de su empresa (en formato vectorial o PNG) y el enlace web deseado. ¡Nos aseguraremos de que su empresa ocupe el lugar que se merece en nuestra página!\n\nSi tiene alguna pregunta mientras tanto, no dude en responder a este correo electrónico.`,
  },
};

const B2B_TEMPLATES = {
  nl: {
    subject: 'Bevestiging B2B-partnership in natura – Project 15/70',
    body: `Beste [Contact Person],\n\nHartelijk dank voor uw interesse om als B2B-partner in natura bij te dragen aan Project 15/70 voor Save the Children. Geweldig dat uw bedrijf samen met ons grenzen wil verleggen voor kinderen wereldwijd!\n\nMet deze e-mail bevestigen wij de ontvangst van uw aanmelding als [Selected Package].\n\nDit is een samenwerking op basis van diensten, expertise of materiaal, en dus géén directe gelddonatie waarvoor een fiscaal attest wordt opgemaakt. Wij nemen zo snel mogelijk contact met u op om te bekijken hoe uw bijdrage het beste kan worden ingezet richting de 17.500 hoogtemeters in Albir, en om een passende zichtbaarheid op maat af te spreken.\n\nHeeft u in de tussentijd nog vragen? Reageer dan gerust op deze e-mail.`,
  },
  en: {
    subject: 'Confirmation of B2B in-kind partnership – Project 15/70',
    body: `Dear [Contact Person],\n\nThank you very much for your interest in contributing as a B2B partner in kind to Project 15/70 for Save the Children. It is wonderful that your company wants to join us in pushing boundaries for children worldwide!\n\nWith this email, we confirm the receipt of your application as [Selected Package].\n\nThis is a partnership based on services, expertise or materials, and therefore not a direct cash donation for which a tax certificate is issued. We will contact you as soon as possible to discuss how your contribution can best be used towards the 17,500 altitude meters in Albir, and to agree on tailored visibility.\n\nIf you have any questions in the meantime, please feel free to reply to this email.`,
  },
  es: {
    subject: 'Confirmación de asociación B2B en especie – Project 15/70',
    body: `Estimado/a [Contact Person],\n\nMuchas gracias por su interés en contribuir como socio B2B en especie a Project 15/70 para Save the Children. ¡Es fantástico que su empresa quiera unirse a nosotros para superar límites por los niños de todo el mundo!\n\nPor medio de este correo electrónico, confirmamos la recepción de su solicitud como [Selected Package].\n\nSe trata de una colaboración basada en servicios, experiencia o material, y por tanto no es una donación en efectivo directa para la que se emite un certificado fiscal. Nos pondremos en contacto con usted lo antes posible para estudiar cómo puede aprovecharse mejor su aporte hacia los 17.500 metros de desnivel en Albir, y acordar una visibilidad a medida.\n\nSi tiene alguna pregunta mientras tanto, no dude en responder a este correo electrónico.`,
  },
};

const ADMIN_TEMPLATES = {
  nl: {
    subject: 'Nieuwe sponsoring aanvraag – Project 15/70',
  },
  en: {
    subject: 'New sponsorship application – Project 15/70',
  },
  es: {
    subject: 'Nueva solicitud de patrocinio – Project 15/70',
  },
};

function corsHeaders() {
  return {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
  };
}

function jsonResponse(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { 'Content-Type': 'application/json', ...corsHeaders() },
  });
}

async function sendEmail({ env, to, subject, text, html, replyTo, from }) {
  const apiKey = env.VITE_RESEND_API_KEY || env.RESEND_API_KEY;
  const sender = env.VITE_RESEND_FROM || env.RESEND_FROM;

  if (!apiKey || !sender) {
    throw new Error('Email service not configured');
  }

  const body = {
    from: sender,
    to,
    subject,
    text,
  };

  if (html) {
    body.html = html;
  }

  if (replyTo) {
    body.reply_to = replyTo;
  }

  const response = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify(body),
  });

  if (!response.ok) {
    const error = await response.text().catch(() => 'Unknown Resend error');
    throw new Error(`Email send failed: ${response.status} ${error}`);
  }

  return response.json();
}

export async function onRequestPost(context) {
  try {
    const { request, env } = context;
    const payload = await request.json();

    // Honeypot: bots usually fill this field
    const honeypot = String(payload.website ?? '');
    if (honeypot !== '') {
      return jsonResponse({ error: 'Spam detected' }, 400);
    }

    const senderEmail = payload.type === 'sponsoring' ? payload.email : payload.email;
    if (senderEmail) {
      await checkRateLimits(env.RATE_LIMITS, request, senderEmail);
    }

    if (payload.type === 'sponsoring') {
      const { language = 'nl', company, contact, email, phone, tier, tierLabel, message } = payload;

      if (!company || !contact || !email || !tier) {
        return jsonResponse({ error: 'Missing required fields' }, 400);
      }

      const lang = ['nl', 'en', 'es'].includes(language) ? language : 'nl';
      const isB2B = tier === 'B2B';
      const displayPackage = tierLabel || tier;
      const template = isB2B ? B2B_TEMPLATES[lang] : SPONSOR_TEMPLATES[lang];

      const text = buildSponsorText(template, contact, displayPackage, lang, env);
      const html = buildSponsorHtml(template, contact, displayPackage, lang, env);

      await sendEmail({
        env,
        to: email,
        subject: template.subject,
        text,
        html,
        replyTo: 'sponsoring@project1570.org',
        from: env.RESEND_FROM,
      });

      const adminTemplate = ADMIN_TEMPLATES[lang];
      const b2bNote = {
        nl: 'Dit is een B2B-partnership in natura: géén directe gelddonatie en géén fiscaal attest.',
        en: 'This is a B2B in-kind partnership: not a direct cash donation and no tax certificate.',
        es: 'Se trata de una asociación B2B en especie: no es una donación en efectivo directa ni se emite certificado fiscal.',
      }[lang];

      const adminLines = [
        `Bedrijf: ${company}`,
        `Contactpersoon: ${contact}`,
        `E-mail: ${email}`,
        `Telefoon: ${phone || '-'}`,
        `Pakket: ${displayPackage}${isB2B ? ' (' + b2bNote + ')' : ''}`,
        isB2B ? `B2B-voorstel: ${message || '-'}` : `Bericht: ${message || '-'}`,
      ].filter(Boolean);

      const adminText = adminLines.join('\n') + '\n\n' + plainTextSignature(lang, env);
      const adminHtmlBody = adminLines
        .map((line) => `<p style="margin:0 0 4px;font-size:14px;line-height:1.5;color:#f4f4f5;">${escapeHtml(line).replace(/\n/g, '<br>')}</p>`)
        .join('') + htmlSignature(lang, env);
      const adminHtml = emailWrapper(adminHtmlBody, env);

      const adminEmail = env.SPONSORING_EMAIL || 'sponsoring@project1570.org';
      await sendEmail({
        env,
        to: adminEmail,
        subject: adminTemplate.subject,
        text: adminText,
        html: adminHtml,
        replyTo: email,
        from: env.RESEND_FROM,
      });

      return jsonResponse({ ok: true });
    }

    // Default contact form handling
    const { name, email, subject, message, to, language = 'nl' } = payload;

    if (!name || !email || !message || !to) {
      return jsonResponse({ error: 'Missing required fields' }, 400);
    }

    const lang = ['nl', 'en', 'es'].includes(language) ? language : 'nl';

    const contactLines = [
      `Naam: ${name}`,
      `E-mail: ${email}`,
      `Onderwerp: ${subject || '-'}`,
      `Bericht:\n${message}`,
    ];

    const contactText = contactLines.join('\n') + '\n\n' + plainTextSignature(lang, env);
    const contactHtmlBody = contactLines
      .map((line) => `<p style="margin:0 0 4px;font-size:14px;line-height:1.5;color:#f4f4f5;">${escapeHtml(line).replace(/\n/g, '<br>')}</p>`)
      .join('') + htmlSignature(lang, env);
    const contactHtml = emailWrapper(contactHtmlBody, env);

    await sendEmail({
      env,
      to,
      subject: subject || 'Contact via website Project 15/70',
      text: contactText,
      html: contactHtml,
      replyTo: email,
      from: env.RESEND_FROM,
    });

    return jsonResponse({ ok: true });
  } catch (error) {
    return jsonResponse({ error: error.message || 'Internal server error' }, 500);
  }
}

export async function onRequestOptions() {
  return new Response(null, {
    status: 204,
    headers: corsHeaders(),
  });
}
