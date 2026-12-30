import { useState, FormEvent } from 'react';
import { Check, X } from 'lucide-react';
import type { Language, Page, TranslationContent } from '../types';
import { subscribeEmail } from '../lib/subscribe';
import { supabase } from '../supabaseClient';
import { PageIntro } from './PageIntro';
// import { Meter } from './Meter';
import { MountainProgress } from './MountainProgress';

interface SponsoringProps {
  t: TranslationContent;
  language: Language;
  navigate: (page: Page) => void;
  onSponsoring: () => Promise<void>;
  totalDonated: number;
}

interface SponsoringCopy {
  title: string;
  lead: string;
  toast: string;
  close: string;
  tierHeaders: [string, string, string];
  table: {
    tier: string;
    features: { label: string; value: string }[];
  }[];
  tableRows: {
    label: string;
    gold: string;
    silver: string;
    bronze: string;
  }[];
  b2b: {
    title: string;
    text: string;
  };
  form: {
    company: string;
    person: string;
    email: string;
    phone: string;
    tier: string;
    tierOptions: { key: string; label: string }[];
    submit: string;
    success: string;
    b2bInfo: string;
    b2bProposalLabel: string;
    b2bProposalPlaceholder: string;
    b2bSubmit: string;
    b2bSuccess: string;
    b2bToast: string;
    subscribeLabel: string;
  };
}

const copy: Record<Language, SponsoringCopy> = {
  nl: {
    title: 'Samen Grenzen Verleggen',
    lead: 'Met uw zakelijke sponsoring maakt uw bedrijf het verschil. Dankzij onze hoofdpartner Fortuna Financial Group worden alle operationele kosten 100% gedekt; uw investering gaat dus integraal naar Save the Children en is fiscaal aftrekbaar binnen de vennootschapsbelasting.\n\nKies hieronder het sponsorpakket dat bij uw onderneming past, vul uw gegevens in en ontvang direct de officiële documentatie en betaalinstructies om uw bijdrage rechtstreeks aan het goede doel te voldoen. Steun dit cruciale werk vandaag nog!',
    toast: 'Bedankt voor uw aanvraag en uw steun! Wij hebben uw gegevens in goede orde ontvangen en de gereserveerde meters zijn alvast toegevoegd aan onze live-balk. Er is zojuist een automatische bevestiging naar uw e-mailadres verzonden. Samen verleggen we grenzen voor kinderen wereldwijd!',
    close: 'Sluiten',
    tierHeaders: ['GOUD', 'ZILVER', 'BRONS'],
    table: [
      { tier: `🥇 GOUD SPONSORS`, features: [
        { label: 'Uw logo op de site', value: `XL logovermelding in de footer én onder elke officiële blogpost/nieuwsbrief.` },
        { label: 'Website hyperlink', value: `Directe hyperlink naar uw website voor maximale SEO-waarde.` },
        { label: 'Social media', value: `Exclusieve, individuele feature post met bedrijfsprofiel op onze officiële kanalen.` },
        { label: 'Content & PR', value: `Officiële persvermelding + persoonlijke foto/videocontent vanuit Albir voor uw eigen corporate marketing.` },
        { label: 'Investering', value: `€ 1000` },
      ]},
      { tier: `🥈 ZILVER SPONSORS`, features: [
        { label: 'Uw logo op de site', value: `Standaard logovermelding in de footer van alle pagina's.` },
        { label: 'Website hyperlink', value: `Directe hyperlink naar uw website.` },
        { label: 'Social media', value: `Vermelding in het collectieve partneroverzicht op social media.` },
        { label: 'Content & PR', value: `—` },
        { label: 'Investering', value: `€ 500` },
      ]},
      { tier: `🥉 BRONS SPONSORS`, features: [
        { label: 'Uw logo op de site', value: `Subtiele logovermelding op de officiële sponsor-pagina.` },
        { label: 'Website hyperlink', value: `Tekst-vermelding (geen hyperlink).` },
        { label: 'Social media', value: `—` },
        { label: 'Content & PR', value: `—` },
        { label: 'Investering', value: `€ 250` },
      ]},
    ],
    tableRows: [
      { label: 'Onderdeel', gold: 'GOUD', silver: 'ZILVER', bronze: 'BRONS' },
      { label: 'Uw logo op de site', gold: `XL logovermelding in de footer én onder elke officiële blogpost/nieuwsbrief.`, silver: `Standaard logovermelding in de footer van alle pagina's.`, bronze: `Subtiele logovermelding op de officiële sponsor-pagina.` },
      { label: 'Website hyperlink', gold: `Directe hyperlink naar uw website voor maximale SEO-waarde.`, silver: `Directe hyperlink naar uw website.`, bronze: `Tekst-vermelding (geen hyperlink).` },
      { label: 'Social media', gold: `Exclusieve, individuele feature post met bedrijfsprofiel op onze officiële kanalen.`, silver: `Vermelding in het collectieve partneroverzicht op social media.`, bronze: `—` },
      { label: 'Content & PR', gold: `Officiële persvermelding + persoonlijke foto/videocontent vanuit Albir voor uw eigen corporate marketing.`, silver: `—`, bronze: `—` },
      { label: 'Investering', gold: `€ 1000`, silver: `€ 500`, bronze: `€ 250` },
    ],
    b2b: {
      title: 'Liever bijdragen met expertise, diensten of materiaal?',
      text: 'Naast financiële sponsoring werken wij ook samen met geselecteerde B2B-sponsors in natura (zoals fysieke begeleiding, materiaal of logistiek), naar het voorbeeld van onze sponsor Bikefit Van Staeyen. Heeft uw bedrijf een dienst of product dat bijdraagt aan een optimale voorbereiding richting de 17.500 hoogtemeters in Albir? Selecteer hieronder \'B2B Sponsor (Diensten / Materiaal)\' en wij nemen contact met u op om een passende zichtbaarheid op maat te bespreken.',
    },
    form: {
      company: 'Naam Bedrijf',
      person: 'Contactpersoon',
      email: 'E-mailadres',
      phone: 'Telefoonnummer',
      tier: 'Gewenst sponsorpakket',
      tierOptions: [
        { key: 'Gold', label: 'Goud' },
        { key: 'Silver', label: 'Zilver' },
        { key: 'Bronze', label: 'Brons' },
        { key: 'B2B', label: 'B2B Sponsor (Diensten / Materiaal)' },
      ],
      submit: 'SPONSOR NU SAVE THE CHILDREN ➔',
      success: 'Bedankt voor uw interesse. We nemen zo snel mogelijk contact met u op.',
      b2bInfo: 'Let op: Een B2B-sponsoring in natura is een rechtstreekse overeenkomst met Project 15/70 ter ondersteuning van de voorbereiding. Deze aanvraag loopt buiten Save the Children om en levert geen fiscaal attest op.',
      b2bProposalLabel: 'OMSCHRIJVING VAN UW B2B-VOORSTEL (DIENSTEN / MATERIAAL)',
      b2bProposalPlaceholder: 'Licht hier kort toe welke expertise, diensten of materialen uw bedrijf graag aanbiedt...',
      b2bSubmit: 'VERSTUUR B2B VOORSTEL ➔',
      b2bSuccess: 'Bedankt voor uw B2B-voorstel. We nemen zo snel mogelijk contact met u op.',
      b2bToast: 'Bedankt voor uw B2B-voorstel! Wij hebben uw gegevens in goede orde ontvangen en nemen binnenkort contact op om de mogelijkheden te bespreken.',
      subscribeLabel: 'Houd mij per e-mail op de hoogte van projectmijlpalen en sponsorupdates.',
    },
  },
  en: {
    title: 'Pushing Borders Together',
    lead: 'With your corporate sponsorship, your company makes the difference. Thanks to our main partner Fortuna Financial Group, all operational costs are 100% covered; your investment therefore goes entirely to Save the Children and is tax-deductible within corporate income tax.\n\nChoose the sponsorship package below that suits your business, fill in your details and receive the official documentation and payment instructions directly to settle your contribution with the charity. Support this crucial work today!',
    toast: 'Thank you for your request and your support! We have successfully received your details, and the reserved meters have been added to our live progress bar. An automatic confirmation has just been sent to your email address. Together, we are pushing boundaries for children worldwide!',
    close: 'Close',
    tierHeaders: ['GOLD', 'SILVER', 'BRONZE'],
    table: [
      { tier: `🥇 GOLD SPONSORS`, features: [
        { label: 'Your logo on the site', value: `XL logo placement in the footer and below every official blog post/newsletter.` },
        { label: 'Website hyperlink', value: `Direct hyperlink to your website for maximum SEO value.` },
        { label: 'Social media', value: `Exclusive, individual feature post with corporate profile on our official channels.` },
        { label: 'Content & PR', value: `Official press mention + personalized photo/video content from Albir for your own corporate marketing.` },
        { label: 'Investment', value: `€ 1000` },
      ]},
      { tier: `🥈 SILVER SPONSORS`, features: [
        { label: 'Your logo on the site', value: `Standard logo placement in the footer of all pages.` },
        { label: 'Website hyperlink', value: `Direct hyperlink to your website.` },
        { label: 'Social media', value: `Mention in our collective partner overview on social media.` },
        { label: 'Content & PR', value: `—` },
        { label: 'Investment', value: `€ 500` },
      ]},
      { tier: `🥉 BRONZE SPONSORS`, features: [
        { label: 'Your logo on the site', value: `Subtle logo placement on the official sponsor page.` },
        { label: 'Website hyperlink', value: `Text mention only (no hyperlink).` },
        { label: 'Social media', value: `—` },
        { label: 'Content & PR', value: `—` },
        { label: 'Investment', value: `€ 250` },
      ]},
    ],
    tableRows: [
      { label: 'Component', gold: 'GOLD', silver: 'SILVER', bronze: 'BRONZE' },
      { label: 'Your logo on the site', gold: `XL logo placement in the footer and below every official blog post/newsletter.`, silver: `Standard logo placement in the footer of all pages.`, bronze: `Subtle logo placement on the official sponsor page.` },
      { label: 'Website hyperlink', gold: `Direct hyperlink to your website for maximum SEO value.`, silver: `Direct hyperlink to your website.`, bronze: `Text mention only (no hyperlink).` },
      { label: 'Social media', gold: `Exclusive, individual feature post with corporate profile on our official channels.`, silver: `Mention in our collective partner overview on social media.`, bronze: `—` },
      { label: 'Content & PR', gold: `Official press mention + personalized photo/video content from Albir for your own corporate marketing.`, silver: `—`, bronze: `—` },
      { label: 'Investment', gold: `€ 1000`, silver: `€ 500`, bronze: `€ 250` },
    ],
    b2b: {
      title: 'Prefer to contribute with expertise, services or materials?',
      text: 'In addition to financial sponsorship, we also collaborate with selected in-kind B2B sponsors (such as physical guidance, equipment, or logistics), following the example of our sponsor Bikefit Van Staeyen. Does your company offer a service or product that contributes to optimal preparation toward the 17,500 elevation meters in Albir? Select \'B2B Sponsor (Services / Materials)\' below and we will contact you to discuss tailored visibility.',
    },
    form: {
      company: 'Company Name',
      person: 'Contact Person',
      email: 'Email Address',
      phone: 'Phone Number',
      tier: 'Preferred Sponsorship Tier',
      tierOptions: [
        { key: 'Gold', label: 'Gold' },
        { key: 'Silver', label: 'Silver' },
        { key: 'Bronze', label: 'Bronze' },
        { key: 'B2B', label: 'B2B Sponsor (Services / Materials)' },
      ],
      submit: 'SPONSOR SAVE THE CHILDREN NOW ➔',
      success: 'Thank you for your interest. We will get back to you as soon as possible.',
      b2bInfo: 'Please note: A B2B in-kind sponsorship is a direct agreement with Project 15/70 to support the preparation. This application is separate from Save the Children and does not provide a tax certificate.',
      b2bProposalLabel: 'DESCRIPTION OF YOUR B2B PROPOSAL (SERVICES / MATERIALS)',
      b2bProposalPlaceholder: 'Briefly describe which expertise, services or materials your company would like to offer...',
      b2bSubmit: 'SEND B2B PROPOSAL ➔',
      b2bSuccess: 'Thank you for your B2B proposal. We will get back to you as soon as possible.',
      b2bToast: 'Thank you for your B2B proposal! We have received your details and will contact you soon to discuss the possibilities.',
      subscribeLabel: 'Keep me updated via email on project milestones and sponsor updates.',
    },
  },
  es: {
    title: 'Superando Límites Juntos',
    lead: 'Con su patrocinio corporativo, su empresa marca la diferencia. Gracias a nuestro socio principal Fortuna Financial Group, todos los costes operativos están cubiertos al 100 %; su inversión se destina íntegramente a Save the Children y es deducible de impuestos dentro del impuesto sobre sociedades.\n\nElija a continuación el paquete de patrocinio que mejor se adapte a su empresa, complete sus datos y reciba directamente la documentación oficial e instrucciones de pago para abonar su aporte a la organización benéfica. ¡Apoye este trabajo crucial hoy mismo!',
    toast: '¡Gracias por su solicitud y por su apoyo! Hemos recibido sus datos correctamente y los metros reservados ya se han sumado a nuestra barra de progreso en vivo. Se acaba de enviar una confirmación automática a su correo electrónico. ¡Juntos, superamos límites por los niños de todo el mundo!',
    close: 'Cerrar',
    tierHeaders: ['ORO', 'PLATA', 'BRONCE'],
    table: [
      { tier: `🥇 ORO SPONSORS`, features: [
        { label: 'Su logo en la web', value: `Ubicación del logo en tamaño XL en el pie de página y debajo de cada blog/boletín oficial.` },
        { label: 'Hipervínculo web', value: `Hipervínculo directo a su sitio web para un máximo valor SEO.` },
        { label: 'Redes sociales', value: `Publicación destacada e individual con perfil corporativo en nuestros canales oficiales.` },
        { label: 'Contenido y RP', value: `Mención oficial en prensa + material de foto/video personalizado desde Albir para su marketing corporativo.` },
        { label: 'Inversión', value: `€ 1000` },
      ]},
      { tier: `🥈 PLATA SPONSORS`, features: [
        { label: 'Su logo en la web', value: `Ubicación estándar del logo en el pie de página de todas las páginas.` },
        { label: 'Hipervínculo web', value: `Hipervínculo directo a su sitio web.` },
        { label: 'Redes sociales', value: `Mención en el resumen colectivo de socios en redes sociales.` },
        { label: 'Contenido y RP', value: `—` },
        { label: 'Inversión', value: `€ 500` },
      ]},
      { tier: `🥉 BRONCE SPONSORS`, features: [
        { label: 'Su logo en la web', value: `Ubicación sutil del logo exclusivamente en la página oficial de patrocinadores.` },
        { label: 'Hipervínculo web', value: `Mención en texto (sin hipervínculo).` },
        { label: 'Redes sociales', value: `—` },
        { label: 'Contenido y RP', value: `—` },
        { label: 'Inversión', value: `€ 250` },
      ]},
    ],
    tableRows: [
      { label: 'Componente', gold: 'ORO', silver: 'PLATA', bronze: 'BRONCE' },
      { label: 'Su logo en la web', gold: `Ubicación del logo en tamaño XL en el pie de página y debajo de cada blog/boletín oficial.`, silver: `Ubicación estándar del logo en el pie de página de todas las páginas.`, bronze: `Ubicación sutil del logo exclusivamente en la página oficial de patrocinadores.` },
      { label: 'Hipervínculo web', gold: `Hipervínculo directo a su sitio web para un máximo valor SEO.`, silver: `Hipervínculo directo a su sitio web.`, bronze: `Mención en texto (sin hipervínculo).` },
      { label: 'Redes sociales', gold: `Publicación destacada e individual con perfil corporativo en nuestros canales oficiales.`, silver: `Mención en el resumen colectivo de socios en redes sociales.`, bronze: `—` },
      { label: 'Contenido y RP', gold: `Mención oficial en prensa + material de foto/video personalizado desde Albir para su marketing corporativo.`, silver: `—`, bronze: `—` },
      { label: 'Inversión', gold: `€ 1000`, silver: `€ 500`, bronze: `€ 250` },
    ],
    b2b: {
      title: '¿Prefiere contribuir con experiencia, servicios o material?',
      text: 'Además del patrocinio financiero, también colaboramos con patrocinadores B2B seleccionados en especie (como acompañamiento físico, material o logística), siguiendo el ejemplo de nuestro patrocinador Bikefit Van Staeyen. ¿Su empresa ofrece un servicio o producto que contribuya a una preparación óptima hacia los 17.500 metros de desnivel en Albir? Seleccione \'Patrocinador B2B (Servicios / Material)\' a continuación y nos pondremos en contacto con usted para acordar una visibilidad a medida.',
    },
    form: {
      company: 'Nombre de la Empresa',
      person: 'Persona de Contacto',
      email: 'Correo Electrónico',
      phone: 'Número de Teléfono',
      tier: 'Paquete de Patrocinio Deseado',
      tierOptions: [
        { key: 'Gold', label: 'Oro' },
        { key: 'Silver', label: 'Plata' },
        { key: 'Bronze', label: 'Bronce' },
        { key: 'B2B', label: 'Patrocinador B2B (Servicios / Material)' },
      ],
      submit: 'PATROCINE A SAVE THE CHILDREN AHORA ➔',
      success: 'Gracias por su interés. Nos pondremos en contacto con usted lo antes posible.',
      b2bInfo: 'Atención: un patrocinio B2B en especie es un acuerdo directo con Project 15/70 para apoyar la preparación. Esta solicitud no forma parte de Save the Children y no genera certificado fiscal.',
      b2bProposalLabel: 'DESCRIPCIÓN DE SU PROPUESTA B2B (SERVICIOS / MATERIALES)',
      b2bProposalPlaceholder: 'Describa brevemente qué experiencia, servicios o materiales le gustaría ofrecer su empresa...',
      b2bSubmit: 'ENVIAR PROPUESTA B2B ➔',
      b2bSuccess: 'Gracias por su propuesta B2B. Nos pondremos en contacto con usted lo antes posible.',
      b2bToast: '¡Gracias por su propuesta B2B! Hemos recibido sus datos correctamente y nos pondremos en contacto pronto para analizar las posibilidades.',
      subscribeLabel: 'Manténganme informado por correo electrónico sobre los hitos del proyecto y las novedades para patrocinadores.',
    },
  },
};

const PACKAGE_EUROS: Record<string, number> = {
  Gold: 1000,
  Silver: 500,
  Bronze: 250,
  B2B: 0,
};

export function Sponsoring({ t, language, navigate, onSponsoring, totalDonated }: SponsoringProps) {
  const c = copy[language];
  const verticalMeters = Math.round(totalDonated);
  const progress = Math.min((verticalMeters / 17500) * 100, 100);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [tier, setTier] = useState(c.form.tierOptions[0].key);
  const [showPopup, setShowPopup] = useState(false);
  const [subscribe, setSubscribe] = useState(false);
  const [b2bProposal, setB2bProposal] = useState('');

  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});

  function clearFieldError(name: string) {
    setFieldErrors((prev) => {
      if (!prev[name]) return prev;
      const next = { ...prev };
      delete next[name];
      return next;
    });
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);

    const formData = new FormData(event.currentTarget);
    const website = String(formData.get('website') || '');
    if (website !== '') {
      // Honeypot filled — silently reject
      return;
    }
    const company = String(formData.get('company') || '').trim();
    const person = String(formData.get('person') || '').trim();
    const email = String(formData.get('email') || '').trim();
    const phone = String(formData.get('phone') || '').trim();
    const selectedTier = String(formData.get('tier') || tier);
    const selectedTierLabel = c.form.tierOptions.find((o) => o.key === selectedTier)?.label || selectedTier;

    const nextErrors: Record<string, string> = {};
    if (!company) nextErrors.company = t.required;
    if (!person) nextErrors.person = t.required;
    if (!email) nextErrors.email = t.required;
    if (subscribe && email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      nextErrors.email = t.invalidEmail;
    }
    if (!phone) nextErrors.phone = t.required;
    if (selectedTier === 'B2B' && !b2bProposal.trim()) {
      nextErrors.b2bProposal = t.required;
    }

    if (Object.keys(nextErrors).length > 0) {
      setFieldErrors(nextErrors);
      return;
    }

    setFieldErrors({});
    setSaving(true);

    const euros = PACKAGE_EUROS[selectedTier] ?? 0;
    const proposalText = selectedTier === 'B2B' ? b2bProposal.trim() : '';

    try {
      if (!supabase) {
        throw new Error('Database connection not available');
      }

      const { error: insertError } = await supabase.from('sponsors').insert({
        company,
        contact_person: person,
        email,
        phone,
        tier: selectedTier,
        amount_eur: euros,
        message: proposalText,
        status: 'pending',
      });

      if (insertError) {
        throw insertError;
      }

      try {
        const response = await fetch('/api/contact', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            type: 'sponsoring',
            language,
            company,
            contact: person,
            email,
            phone,
            tier: selectedTier,
            tierLabel: selectedTierLabel,
            message: proposalText,
            website,
          }),
        });

        if (!response.ok && response.status !== 404) {
          console.warn('Email worker returned', response.status);
        }
      } catch (emailErr) {
        console.warn('Email worker unavailable:', emailErr);
      }

      if (subscribe && email) {
        await subscribeEmail(email, 'sponsor', language, website);
      }

      (event.target as HTMLFormElement).reset();
      setSubscribe(false);
      setB2bProposal('');
      await onSponsoring();
      setShowPopup(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to submit request');
    } finally {
      setSaving(false);
    }
  }

  return (
    <>
      <PageIntro title={c.title} lead={c.lead} className="!pb-2" />

      {/* <Meter totalDonated={totalDonated} t={t} /> */}
      <MountainProgress percentage={progress} language={language} />

      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div className="hidden md:block overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr>
                <th className="p-3 text-xs uppercase tracking-wider text-white/40 border-b border-white/10"></th>
                <th className="p-3 text-xs uppercase tracking-wider text-amber-400 border-b border-white/10 w-1/4 bg-amber-600/10">🥇 {c.tierHeaders[0]}</th>
                <th className="p-3 text-xs uppercase tracking-wider text-slate-300 border-b border-white/10 w-1/4 bg-slate-500/10">🥈 {c.tierHeaders[1]}</th>
                <th className="p-3 text-xs uppercase tracking-wider text-orange-300 border-b border-white/10 w-1/4 bg-orange-800/10">🥉 {c.tierHeaders[2]}</th>
              </tr>
            </thead>
            <tbody>
              {c.tableRows.slice(1).map((row, i) => (
                <tr key={i} className="border-b border-white/5">
                  <td className="p-3 text-sm text-white/70">{row.label}</td>
                  <td className="p-3 text-sm text-white/90 bg-amber-600/5">{row.gold}</td>
                  <td className="p-3 text-sm text-white/90 bg-slate-500/5">{row.silver}</td>
                  <td className="p-3 text-sm text-white/90 bg-orange-800/5">{row.bronze}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="md:hidden space-y-4">
          {c.table.map((tier, i) => (
            <div
              key={i}
              className={`rounded-lg border border-white/10 p-4 ${i === 0 ? 'bg-amber-600/10' : i === 1 ? 'bg-slate-500/10' : 'bg-orange-800/10'}`}
            >
              <h3 className={`text-sm font-bold uppercase tracking-wider mb-2 ${i === 0 ? 'text-amber-400' : 'text-white/90'}`}>
                {tier.tier}
              </h3>
              {tier.features.map((feature, fi) => (
                <div key={fi} className="mb-1">
                  <span className="text-xs font-semibold text-white/70 mr-1">{feature.label}:</span>
                  <span className="text-sm text-white/90">{feature.value}</span>
                </div>
              ))}
            </div>
          ))}
        </div>
      </section>

      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pb-6">
        <div className="rounded-xl border border-white/10 border-l-4 border-l-[#c05a28] bg-[#111] p-6">
          <h3 className="text-lg font-semibold text-white mb-2">{c.b2b.title}</h3>
          <p className="text-sm leading-relaxed text-white/80">{c.b2b.text}</p>
        </div>
      </section>

      <section className="contact-layout !py-6">
        <form className="contact-form !p-6" onSubmit={handleSubmit} noValidate>
          <input
            type="text"
            name="website"
            tabIndex={-1}
            autoComplete="off"
            defaultValue=""
            style={{ position: 'absolute', left: '-9999px' }}
            aria-hidden="true"
          />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <label>
              {c.form.company}
              <input name="company" onInput={() => clearFieldError('company')} />
              {fieldErrors.company && <p className="text-xs font-normal text-orange-500 mt-1 block lowercase-reset">{fieldErrors.company}</p>}
            </label>
            <label>
              {c.form.person}
              <input name="person" onInput={() => clearFieldError('person')} />
              {fieldErrors.person && <p className="text-xs font-normal text-orange-500 mt-1 block lowercase-reset">{fieldErrors.person}</p>}
            </label>
            <label>
              {c.form.email}
              <input name="email" type="email" onInput={() => clearFieldError('email')} />
              {fieldErrors.email && <p className="text-xs font-normal text-orange-500 mt-1 block lowercase-reset">{fieldErrors.email}</p>}
            </label>
            <label>
              {c.form.phone}
              <input name="phone" type="tel" onInput={() => clearFieldError('phone')} />
              {fieldErrors.phone && <p className="text-xs font-normal text-orange-500 mt-1 block lowercase-reset">{fieldErrors.phone}</p>}
            </label>
          </div>
          <label>
            {c.form.tier}
            <select name="tier" value={tier} onChange={(e) => { setTier(e.target.value); clearFieldError('tier'); clearFieldError('b2bProposal'); }}>
              {c.form.tierOptions.map((option) => (
                <option key={option.key} value={option.key}>{option.label}</option>
              ))}
            </select>
          </label>
          {tier === 'B2B' && (
            <div className="rounded-lg border border-white/10 bg-[#c05a28]/10 p-3 text-sm text-white/80">
              {c.form.b2bInfo}
            </div>
          )}
          {tier === 'B2B' && (
            <label>
              {c.form.b2bProposalLabel}
              <textarea
                name="message"
                rows={3}
                value={b2bProposal}
                placeholder={c.form.b2bProposalPlaceholder}
                onChange={(event) => {
                  setB2bProposal(event.target.value);
                  clearFieldError('b2bProposal');
                }}
              />
              {fieldErrors.b2bProposal && <p className="text-xs font-normal text-orange-500 mt-1 block lowercase-reset">{fieldErrors.b2bProposal}</p>}
            </label>
          )}
          <label className="newsletter-optin">
            <input
              type="checkbox"
              name="subscribe"
              checked={subscribe}
              onChange={(event) => setSubscribe(event.target.checked)}
            />
            <span className="leading-snug">{c.form.subscribeLabel}</span>
          </label>
          {error && <p className="error-message">{error}</p>}
          <button className="button button-primary cta-large" type="submit" disabled={saving}>
            <img className="cta-stc" src="/images/sponsor/stc-embleem.png" alt="Save the Children" /> {saving ? '...' : (tier === 'B2B' ? c.form.b2bSubmit : c.form.submit)}
          </button>
        </form>
      </section>

      {showPopup && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4"
          onClick={() => setShowPopup(false)}
          role="dialog"
          aria-modal="true"
        >
          <div
            className="relative max-w-md w-full rounded-xl border border-white/10 bg-[#18181b] p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="absolute top-3 right-3 text-white/60 hover:text-white"
              onClick={() => setShowPopup(false)}
              aria-label={c.close}
            >
              <X size={20} />
            </button>
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-[var(--orange)]/20 text-[var(--orange)]">
              <Check size={24} />
            </div>
            <h3 className="mb-2 text-lg font-semibold text-white">{tier === 'B2B' ? c.form.b2bSuccess : c.form.success}</h3>
            <p className="text-sm leading-relaxed text-white/80">{tier === 'B2B' ? c.form.b2bToast : c.toast}</p>
            <button
              className="button button-primary mt-6 w-full"
              onClick={() => setShowPopup(false)}
            >
              {c.close}
            </button>
          </div>
        </div>
      )}

      <section className="home-cta"></section>
    </>
  );
}
