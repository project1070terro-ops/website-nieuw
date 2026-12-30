import { Mountain } from 'lucide-react';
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

export function Donate({ t, language, totalDonated }: DonateProps) {
  const verticalMeters = Math.round(totalDonated);
  const progress = Math.min((verticalMeters / 17500) * 100, 100);

  function donationUrl(amount: number) {
    return `https://actie.voorsavethechildren.nl/fundraisers/project15-70/donate?amount=${amount}&locale=${language}`;
  }

  const widgetSrc = `https://actie.voorsavethechildren.nl/flexplate/fundraisers/project15-70/widget?width=100%25&locale=${language}`;

  return (
    <>
      <PageIntro title={t.donateTitle} lead={t.donateLead} className="donate-intro" />
      <MountainProgress percentage={progress} language={language} />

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
      </section>

      <section className="donation-form donate-widget">
        <p className="eyebrow">{t.donationForm}</p>
        <h2>{t.choose}</h2>
        <iframe
          src={widgetSrc}
          width="100%"
          height="540"
          frameBorder="0"
          allowTransparency
          title="Save the Children donation widget"
          loading="lazy"
        />
      </section>
    </>
  );
}
