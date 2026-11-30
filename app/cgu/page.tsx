import type { Metadata } from 'next'
import { siteConfig } from '@/config/site.config'
import { buildMetadata } from '@/lib/seo'
import { LegalPage } from '@/components/layout/LegalPage'

export const metadata: Metadata = buildMetadata({
  title: "Conditions d'utilisation du site SOS Chauffage Besançon",
  description: `Règles d'usage du site ${siteConfig.businessName} : accès, contenus, responsabilité, formulaire de demande et droit applicable, en français courant.`,
  path: '/cgu',
  noindex: true,
})

export default function CGU() {
  return (
    <LegalPage
      title="Conditions générales d'utilisation"
      subtitle={`Règles d'usage du site ${siteConfig.businessName}.`}
    >
      <section>
        <h2>1. Acceptation</h2>
        <p>
          Naviguer sur ce site revient à accepter ces conditions d&apos;utilisation. Une personne
          qui ne les accepte pas est invitée à quitter le site.
        </p>
      </section>
      <section>
        <h2>2. Objet du site</h2>
        <p>
          Le site présente des prestations de {siteConfig.trade.toLowerCase()} à {siteConfig.city} (
          {siteConfig.departmentName}, {siteConfig.department}) et dans les communes voisines. Les
          informations publiées ont une valeur indicative : seul le devis remis avant intervention
          fait foi sur le contenu et le prix de la prestation.
        </p>
      </section>
      <section>
        <h2>3. Demandes envoyées via le site</h2>
        <p>
          Décrire votre panne dans le formulaire reste une prise de contact, jamais un bon de commande. Nous vous
          rappelons pour comprendre la panne de chauffage, puis chacun reste libre de proposer,
          d&apos;accepter ou de décliner une intervention.
        </p>
      </section>
      <section>
        <h2>4. Contenus des conseils</h2>
        <p>
          Nos conseils sur la chaudière, le ballon ou la pompe à chaleur donnent des repères
          généraux. Ils ne valent pas un diagnostic sur place, et l&apos;éditeur n&apos;est pas
          responsable d&apos;un dommage causé par un geste appliqué sans vérifier votre installation.
        </p>
      </section>
      <section>
        <h2>5. Responsabilité</h2>
        <p>
          L&apos;éditeur veille à publier des informations justes, sans pouvoir promettre
          qu&apos;elles soient complètes. Sa responsabilité ne saurait être engagée pour un dommage
          indirect lié à l&apos;usage du site ou d&apos;une interruption de service.
        </p>
      </section>
      <section>
        <h2>6. Droit applicable</h2>
        <p>
          La loi française régit ces règles d&apos;usage. Un litige sans issue amiable irait devant un tribunal français.
        </p>
      </section>
    </LegalPage>
  )
}
