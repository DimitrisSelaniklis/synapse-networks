import { Link } from 'react-router-dom'
import { Seo, Cta } from '../ui.jsx'
import { featured, heroImg } from '../photos.js'

const services = [
  ['01', 'Οπτικές ίνες', 'FTTH, backbone, τερματισμοί και συγκολλήσεις, με μετρήσεις OTDR.'],
  ['02', 'Δίκτυα χαλκού', 'Δομημένη καλωδίωση, τηλεφωνία και legacy υποδομές.'],
  ['03', 'Δίκτυα LAN', 'Τοπικά δίκτυα για επιχειρήσεις, ξενοδοχεία και κατοικίες.'],
]
const steps = [
  ['Μελέτη', 'Καταγραφή αναγκών και σχεδιασμός της υποδομής.'],
  ['Πρόταση', 'Τεχνική πρόταση προσαρμοσμένη στο έργο σας.'],
  ['Εγκατάσταση', 'Πιστοποιημένοι τεχνικοί με επαγγελματικό εξοπλισμό.'],
  ['Μέτρηση', 'Έλεγχος με OTDR και παράδοση του δικτύου.'],
]

export default function Home() {
  return (
    <>
      <Seo
        title="Synapse Networks | Οπτικές ίνες και δομημένη καλωδίωση"
        description="Μελέτη, σχεδιασμός και εγκατάσταση δικτύων οπτικών ινών, χαλκού και LAN για επιχειρήσεις, ξενοδοχεία και παρόχους."
      />

      <section className="hero">
        <div className="wrap hero-grid">
          <div>
            <p className="kicker">Intelligent connectivity</p>
            <h1>Υποδομές οπτικών ινών και δικτύων, από τη μελέτη έως την παράδοση</h1>
            <p className="lead">
              Η Synapse Networks Ο.Ε. σχεδιάζει και υλοποιεί τηλεπικοινωνιακές υποδομές υψηλής
              αξιοπιστίας για επιχειρήσεις, ξενοδοχεία και παρόχους.
            </p>
            <div className="actions">
              <Link to="/epikoinonia" className="btn btn-p">Ζητήστε προσφορά</Link>
              <Link to="/erga" className="btn btn-g">Δείτε τα έργα μας</Link>
            </div>
          </div>

          <figure className="scope" aria-label="Ενδεικτική μέτρηση OTDR">
            <svg viewBox="0 0 600 280" role="img" aria-label="Γράφημα μέτρησης OTDR">
              <defs>
                <pattern id="g" width="50" height="40" patternUnits="userSpaceOnUse">
                  <path d="M50 0H0V40" fill="none" stroke="currentColor" strokeWidth="1" />
                </pattern>
                <linearGradient id="fade" x1="0" x2="0" y1="0" y2="1">
                  <stop offset="0" stopColor="#2fc4bd" stopOpacity=".28" />
                  <stop offset="1" stopColor="#2fc4bd" stopOpacity="0" />
                </linearGradient>
              </defs>
              <rect width="600" height="280" fill="url(#g)" className="scope-grid" />
              <path className="scope-area" fill="url(#fade)" d="M0 50 L90 62 L96 38 L99 76 L220 100 L226 94 L229 122 L360 146 L366 118 L369 164 L520 198 L526 150 L529 232 L600 234 V280 H0Z" />
              <path pathLength="1" className="scope-line" d="M0 50 L90 62 L96 38 L99 76 L220 100 L226 94 L229 122 L360 146 L366 118 L369 164 L520 198 L526 150 L529 232 L600 234" />
            </svg>
            <figcaption className="mono">
              <span>OTDR · 1310 / 1550 nm</span>
              <span>ενδεικτική μέτρηση</span>
            </figcaption>
          </figure>
        </div>
        <ul className="wrap chips" aria-label="Εξειδίκευση">
          {['FTTH', 'Backbone', 'Τερματισμοί', 'Συγκολλήσεις', 'Δομημένη καλωδίωση', 'LAN'].map((c) => <li key={c}>{c}</li>)}
        </ul>
      </section>

      <section className="sec">
        <div className="wrap">
          <p className="kicker">Υπηρεσίες</p>
          <h2>Ολοκληρωμένες λύσεις δικτύωσης</h2>
          <div className="grid3">
            {services.map(([n, t, d]) => (
              <Link to="/ypiresies" key={n} className="card">
                <span className="mono num">{n}</span>
                <h3>{t}</h3>
                <p>{d}</p>
                <span className="more">Περισσότερα →</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="sec alt">
        <div className="wrap split">
          <img src={heroImg} alt="Δέσμη οπτικών ινών" width="480" height="486" loading="lazy" />
          <div>
            <p className="kicker">Για ποιους</p>
            <h2>Εμπειρία σε επιχειρήσεις, ξενοδοχεία και έργα παρόχων</h2>
            <p>
              Η ομάδα μας αποτελείται από έμπειρους και πιστοποιημένους τεχνικούς με πολυετή
              εμπειρία σε επιχειρηματικούς και ξενοδοχειακούς χώρους, καθώς και σε έργα παρόχων.
            </p>
            <ul className="ticks">
              <li>Επιχειρήσεις και γραφεία</li>
              <li>Ξενοδοχεία και τουριστικές μονάδες</li>
              <li>Πάροχοι και εργολάβοι</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <p className="kicker">Πώς δουλεύουμε</p>
          <h2>Από τη μελέτη έως την παράδοση</h2>
          <ol className="steps">
            {steps.map(([t, d], i) => (
              <li key={t}>
                <span className="mono num">0{i + 1}</span>
                <h3>{t}</h3>
                <p>{d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="sec alt">
        <div className="wrap">
          <div className="row-head">
            <div>
              <p className="kicker">Έργα</p>
              <h2>Από τα έργα μας</h2>
            </div>
            <Link to="/erga" className="more">Όλη η gallery →</Link>
          </div>
          <div className="strip">
            {featured.map((p) => (
              <Link to="/erga" key={p.n}><img src={p.thumb} alt={p.alt} width={p.w} height={p.h} loading="lazy" /></Link>
            ))}
          </div>
        </div>
      </section>

      <Cta />
    </>
  )
}
