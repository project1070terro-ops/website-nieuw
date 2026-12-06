import { checkRateLimits } from '../_lib/rateLimit.js';

const SPONSOR_TEMPLATES = {
  nl: {
    subject: 'Bevestiging aanmelding sponsorpakket – Project 15/70',
    body: `Beste [Contact Person],

Hartelijk dank voor uw interesse in een van de zakelijke sponsorpakketten voor ons project ter ondersteuning van Save the Children. Geweldig dat uw bedrijf samen met ons grenzen wil verleggen voor kinderen wereldwijd!

Met deze e-mail bevestigen wij de ontvangst van uw aanmelding voor het [Selected Package].

Hoe verloopt het proces nu verder?
Aangezien dit een volledig non-profit initiatief is, ontvangen wij zelf geen gelden. Om uw sponsoring definitief te maken en uw logo op onze website te plaatsen, kunt u de gekozen investering rechtstreeks overmaken aan Save the Children via de officielle donatielink op onze homepage.

Zodra uw donatie is voldaan, kunt u reageren op deze e-mail met uw bedrijfslogo (als vector- of PNG-bestand) en de gewenste hyperlink voor de website. Wij zorgen er dan voor dat uw bedrijf de verdiende plek op onze pagina krijgt!

Heeft u in de tussentijd nog vragen? Reageer dan gerust op deze e-mail.

Met vriendelijke en sportieve groet,
Terro
Initiatiefnemer Project 15/70`,
  },
  en: {
    subject: 'Confirmation of sponsorship package application – Project 15/70',
    body: `Dear [Contact Person],

Thank you very much for your interest in one of our corporate sponsorship packages supporting Save the Children. It is wonderful that your company wants to join us in pushing boundaries for children worldwide!

With this email, we confirm the receipt of your application for the [Selected Package].

How does the process work from here?
As this is a fully non-profit initiative, we do not collect any funds ourselves. To finalize your sponsorship and feature your logo on our website, you can transfer your chosen investment directly to Save the Children using the official donation link on our homepage.

Once your donation is completed, please reply to this email with your company logo (as a vector or PNG file) and your preferred website hyperlink. We will then ensure your company receives its well-deserved spot on our page!

If you have any questions in the meantime, please feel free to reply to this email.

Kind and sporty regards,
Terro
Initiator of Project 15/70`,
  },
  es: {
    subject: 'Confirmación de solicitud de paquete de patrocinio – Project 15/70',
    body: `Estimado/a [Contact Person],

Muchas gracias por su interés en uno de nuestros paquetes de patrocinio corporativo para nuestro proyecto en apoyo a Save the Children. ¡Es fantástico que su empresa quiera unirse a nosotros para superar límites por los niños de todo el mundo!

Por medio de este correo electrónico, confirmamos la recepción de su solicitud para el [Selected Package].

¿Cómo continúa el proceso a partir de ahora?
Dado que se trata de una iniciativa totalmente sin fines de lucro, nosotros no recibimos ningún fondo. Para hacer efectivo su patrocinio y colocar su logotipo en nuestro sitio web, puede transferir la inversión elegida directamente a Save the Children a través del enlace oficial de donación en nuestra página de inicio.

Una vez realizada su donación, puede responder a este correo electrónico adjuntando el logotipo de su empresa (en formato vectorial o PNG) y el enlace web deseado. ¡Nos aseguraremos de que su empresa ocupe el lugar que se merece en nuestra página!

Si tiene alguna pregunta mientras tanto, no dude en responder a este correo electrónico.

Atentamente,
Terro
Promotor de Project 15/70`,
  },
};

const B2B_TEMPLATES = {
  nl: {
    subject: 'Bevestiging B2B-partnership in natura – Project 15/70',
    body: `Beste [Contact Person],

Hartelijk dank voor uw interesse om als B2B-partner in natura bij te dragen aan Project 15/70 voor Save the Children. Geweldig dat uw bedrijf samen met ons grenzen wil verleggen voor kinderen wereldwijd!

Met deze e-mail bevestigen wij de ontvangst van uw aanmelding als [Selected Package].

Dit is een samenwerking op basis van diensten, expertise of materiaal, en dus géén directe gelddonatie waarvoor een fiscaal attest wordt opgemaakt. Wij nemen zo snel mogelijk contact met u op om te bekijken hoe uw bijdrage het beste kan worden ingezet richting de 17.500 hoogtemeters in Albir, en om een passende zichtbaarheid op maat af te spreken.

Heeft u in de tussentijd nog vragen? Reageer dan gerust op deze e-mail.

Met vriendelijke en sportieve groet,
Terro
Initiatiefnemer Project 15/70`,
  },
  en: {
    subject: 'Confirmation of B2B in-kind partnership – Project 15/70',
    body: `Dear [Contact Person],

Thank you very much for your interest in contributing as a B2B partner in kind to Project 15/70 for Save the Children. It is wonderful that your company wants to join us in pushing boundaries for children worldwide!

With this email, we confirm the receipt of your application as [Selected Package].

This is a partnership based on services, expertise or materials, and therefore not a direct cash donation for which a tax certificate is issued. We will contact you as soon as possible to discuss how your contribution can best be used towards the 17,500 altitude meters in Albir, and to agree on tailored visibility.

If you have any questions in the meantime, please feel free to reply to this email.

Kind and sporty regards,
Terro
Initiator of Project 15/70`,
  },
  es: {
    subject: 'Confirmación de asociación B2B en especie – Project 15/70',
    body: `Estimado/a [Contact Person],

Muchas gracias por su interés en contribuir como socio B2B en especie a Project 15/70 para Save the Children. ¡Es fantástico que su empresa quiera unirse a nosotros para superar límites por los niños de todo el mundo!

Por medio de este correo electrónico, confirmamos la recepción de su solicitud como [Selected Package].

Se trata de una colaboración basada en servicios, experiencia o material, y por tanto no es una donación en efectivo directa para la que se emite un certificado fiscal. Nos pondremos en contacto con usted lo antes posible para estudiar cómo puede aprovecharse mejor su aporte hacia los 17.500 metros de desnivel en Albir, y acordar una visibilidad a medida.

Si tiene alguna pregunta mientras tanto, no dude en responder a este correo electrónico.

Atentamente,
Terro
Promotor de Project 15/70`,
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

async function sendEmail({ env, to, subject, text, replyTo, from }) {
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

      const text = template.body
        .replace(/\[Contact Person\]/g, contact)
        .replace(/\[Selected Package\]/g, displayPackage);

      await sendEmail({
        env,
        to: email,
        subject: template.subject,
        text,
        replyTo: 'sponsoring@project1570.org',
        from: env.RESEND_FROM,
      });

      const adminTemplate = ADMIN_TEMPLATES[lang];
      const b2bNote = {
        nl: 'Dit is een B2B-partnership in natura: géén directe gelddonatie en géén fiscaal attest.',
        en: 'This is a B2B in-kind partnership: not a direct cash donation and no tax certificate.',
        es: 'Se trata de una asociación B2B en especie: no es una donación en efectivo directa ni se emite certificado fiscal.',
      }[lang];

      const adminText = [
        `Bedrijf: ${company}`,
        `Contactpersoon: ${contact}`,
        `E-mail: ${email}`,
        `Telefoon: ${phone || '-'}`,
        `Pakket: ${displayPackage}${isB2B ? ' (' + b2bNote + ')' : ''}`,
        isB2B ? `B2B-voorstel: ${message || '-'}` : `Bericht: ${message || '-'}`,
      ].filter(Boolean).join('\n');

      const adminEmail = env.SPONSORING_EMAIL || 'sponsoring@project1570.org';
      await sendEmail({
        env,
        to: adminEmail,
        subject: adminTemplate.subject,
        text: adminText,
        replyTo: email,
        from: env.RESEND_FROM,
      });

      return jsonResponse({ ok: true });
    }

    // Default contact form handling
    const { name, email, subject, message, to } = payload;

    if (!name || !email || !message || !to) {
      return jsonResponse({ error: 'Missing required fields' }, 400);
    }

    const text = [
      `Naam: ${name}`,
      `E-mail: ${email}`,
      `Onderwerp: ${subject || '-'}`,
      `Bericht:\n${message}`,
    ].join('\n');

    await sendEmail({
      env,
      to,
      subject: subject || 'Contact via website Project 15/70',
      text,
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
