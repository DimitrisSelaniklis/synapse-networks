import { Seo, Head, Cta } from '../ui.jsx'
import { rackImg } from '../photos.js'

export default function About() {
  return (
    <>
      <Seo title="Εταιρεία | Synapse Networks" description="Η Synapse Networks Ο.Ε. παρέχει ολοκληρωμένες λύσεις δικτύωσης, από τη μελέτη έως την πλήρη υλοποίηση." />
      <div className="wrap">
        <Head kicker="Εταιρεία" title="Η Synapse Networks" />
        <div className="split about">
          <div>
            <p>
              Η <strong>Synapse Networks Ο.Ε.</strong> είναι μια δυναμική εταιρεία με εξειδίκευση στον
              χώρο των τηλεπικοινωνιών και της πληροφορικής. Παρέχουμε ολοκληρωμένες λύσεις
              δικτύωσης, από τη μελέτη έως και την πλήρη υλοποίηση, προσφέροντας υποδομές υψηλής
              αξιοπιστίας.
            </p>
            <p>
              Η ομάδα μας αποτελείται από έμπειρους και πιστοποιημένους τεχνικούς με πολυετή εμπειρία
              σε επιχειρηματικούς και ξενοδοχειακούς χώρους, καθώς και σε έργα παρόχων.
            </p>
            <ul className="ticks">
              <li>Μελέτη και σχεδιασμός τηλεπικοινωνιακών υποδομών</li>
              <li>Τεχνικές προτάσεις προσαρμοσμένες στις ανάγκες σας</li>
              <li>Πιστοποιημένη εγκατάσταση με επαγγελματικό εξοπλισμό</li>
            </ul>
          </div>
          <img src={rackImg} alt="Rack με οπτικές συνδέσεις" width="525" height="700" loading="lazy" />
        </div>
      </div>
      <Cta />
    </>
  )
}
