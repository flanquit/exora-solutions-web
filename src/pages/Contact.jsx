import PageHero from '../components/PageHero.jsx'
import Contact from '../components/Contact.jsx'
import { brand } from '../data.js'

export default function ContactPage() {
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
