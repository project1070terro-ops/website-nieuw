import { Banknote, Mountain } from 'lucide-react';
import type { Donation, Language, Page, TranslationContent } from '../types';
import { PageIntro } from './PageIntro';
import { MountainProgress } from './MountainProgress';

interface DonateProps {
  t: TranslationContent;
  language: Language;
  navigate: (page: Page) => void;
  donations: Donation[];
  totalDonated: number;
  onDonation: () => Promise<void>;
}

const customLabels: Record<Language, { title: string; price: string; hm: string }> = {
  nl: { title: 'Anders', price: 'Vrij bedrag', hm: '' },
  en: { title: 'Other', price: 'Custom amount', hm: '' },
  es: { title: 'Otro', price: 'Cantidad libre', hm: '' },
};

export function Donate({ t, language, totalDonated }: DonateProps) {
  const verticalMeters = Math.round(totalDonated);
  const progress = Math.min((verticalMeters / 17500) * 100, 100);
  const custom = customLabels[language];

  const baseDonationUrl = `https://actie.voorsavethechildren.nl/fundraisers/project15-70/donate?locale=${language}`;
  function donationUrl(amount: number) {
    return `${baseDonationUrl}&amount=${amount}`;
  }

  return (
    <>
      <PageIntro title={t.donateTitle} lead={t.donateLead} className="donate-intro" />
      <MountainProgress percentage={progress} language={language} />

      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div className="rounded-xl border border-white/10 border-l-4 border-l-[#c05a28] bg-[#111] p-6">
          <h3 className="text-lg font-semibold text-white mb-2">{t.donateInfoTitle}</h3>
          <p className="text-sm leading-relaxed text-white/80">{t.donateInfo}</p>
        </div>
      </section>

      <section className="tier-grid">
        {t.tiers.map(([title, price, hm]) => {
          const amount = Number(price.replace(/\D/g, ''));
          return (
            <a
              key={title}
              className="tier"
              href={donationUrl(amount)}
              target="_blank"
              rel="noopener noreferrer"
              style={{ textDecoration: 'none', color: 'inherit' }}
            >
              <Mountain size={20} />
              <span>{title}</span>
              <strong>{price}</strong>
              <small>{hm}</small>
            </a>
          );
        })}
        <a
          className="tier tier-custom"
          href={baseDonationUrl}
          target="_blank"
          rel="noopener noreferrer"
          style={{ textDecoration: 'none', color: 'inherit' }}
        >
          <Banknote size={20} />
          <div className="tier-custom-text">
            <span>{custom.title}</span>
            <strong>{custom.price}</strong>
          </div>
          {custom.hm && <small>{custom.hm}</small>}
        </a>
      </section>

      <section className="home-cta"></section>
    </>
  );
}
