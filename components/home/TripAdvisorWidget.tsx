import { useTranslations } from "next-intl";

// Link alle recensioni su TripAdvisor (26/12/2026). Prima qui c'era anche il
// widget ufficiale (script da jscache.com), tolto su decisione di Marco: la
// policy di sicurezza del sito lo bloccava, e consentirlo avrebbe esteso la
// fiducia a uno script di terzi su tutto il sito, pagina di pagamento
// compresa, oltre a richiedere i cookie di TripAdvisor nella cookie policy.
// Il link porta alla scheda dell'hotel (Sanity: Impostazioni ▸ Info Hotel ▸
// Link TripAdvisor) e funziona senza script. Il prop `locale` resta per
// compatibilità con il chiamante ma non serve più.

export default function TripAdvisorWidget({ url }: { url: string; locale?: string }) {
  const t = useTranslations("Home.recensioni");

  return (
    <div className="flex flex-col items-center gap-4 text-center">
      <a
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        className="text-sm font-semibold text-primary hover:text-accent"
      >
        {t("cta")} →
      </a>
    </div>
  );
}
