import { PhoneCall } from 'lucide-react'
import { siteConfig } from '@/config/site.config'
import { Button } from '@/components/ui/Button'
import { LeadForm } from '@/components/ui/LeadForm'

/**
 * Formulaire de fin des pages intérieures (30/11/2026), sur le modèle du dernier bloc de
 * l'accueil : il remplace le bandeau d'appel en gardant son titre et sa phrase, page par page.
 * Le formulaire est le même que celui du bloc 1 (champs et envoi inchangés), avec ses propres ids.
 */
export function FormulaireFin({ title, subtitle }: { title: string; subtitle: string }) {
  return (
    <section id="devis" className="plage-page bg-calcaire-voile" aria-labelledby="devis-titre">
      <div className="enceinte grid items-start gap-10 lg:grid-cols-12 lg:gap-14">
        <div className="mx-auto max-w-xl text-center lg:col-span-5 lg:mx-0 lg:max-w-none lg:text-left">
          <p className="surtitre mb-5 flex items-center justify-center gap-3 text-laiton-patine lg:justify-start">
            <span aria-hidden="true" className="h-px w-8 bg-laiton-franc" />
            Décrire ma panne
          </p>
          <h2 id="devis-titre" className="text-titre-l text-fonte-abysse md:text-titre-xl">
            {title}
          </h2>
          <p className="mt-5 text-chapo text-calcaire-basalte">{subtitle}</p>
          <div className="mt-7 flex justify-center lg:justify-start">
            <Button href={`tel:${siteConfig.phone}`} variant="laiton" size="ample" className="chiffre whitespace-nowrap">
              <PhoneCall size={18} strokeWidth={2.2} aria-hidden="true" />
              {siteConfig.phoneDisplay}
            </Button>
          </div>
          {/* Les trois repères du bandeau d'appel d'avant, gardés mot pour mot (Search Console). */}
          <ul className="mt-6 flex flex-wrap justify-center gap-x-8 gap-y-2 text-legende text-calcaire-ombre lg:justify-start">
            <li>{siteConfig.availability}</li>
            <li>Tarif annoncé avant l’intervention</li>
            <li>Demande en ligne sans engagement</li>
          </ul>
        </div>
        <div className="mx-auto w-full max-w-xl lg:col-span-7 lg:max-w-none">
          <LeadForm idPrefix="fin-" />
        </div>
      </div>
    </section>
  )
}

export default FormulaireFin
