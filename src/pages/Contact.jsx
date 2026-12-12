import PageHero from '../components/PageHero.jsx'
import Contact from '../components/Contact.jsx'
import { brand } from '../data.js'
import usePageMeta from '../usePageMeta.js'

export default function ContactPage() {
  usePageMeta({
    title: 'Contact Us',
    description: 'Contact Exora Solutions. Call +263 773 108 707, WhatsApp +263 772 228 926, or email consult@exorasol.com to start your integrated solution.',
    path: '/contact',
  })
  return (
    <div className="page">
      <PageHero
        crumb="Contact"
        eyebrow="Contact Us"
        title="Let's build your"
        accent="integrated solution."
        description={brand.promise}
        image="/images/1556763.jpg"
      />
      <Contact withHeading={false} />
    </div>
  )
}
