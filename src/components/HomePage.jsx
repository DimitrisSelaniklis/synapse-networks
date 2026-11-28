import React, { useState } from 'react';
import { Modal } from 'react-bootstrap';
import '@fontsource/ibm-plex-sans/greek-400.css';
import '@fontsource/ibm-plex-sans/greek-600.css';
import '@fontsource/ibm-plex-sans/latin-400.css';
import '@fontsource/ibm-plex-sans/latin-600.css';
import './site.css';
import ContactUs from './ContactUs';

// Loaded once at build time, no useEffect or "Loading images..." state needed.
const projectImages = Object.values(
  import.meta.glob('../assets/carousel_images/*.{jpg,jpeg,JPEG,png,gif}', { eager: true })
).map((m) => m.default);

const services = [
  {
    title: 'Οπτικές ίνες',
    text: 'FTTH, backbone, τερματισμοί και συγκολλήσεις, με μετρήσεις OTDR σε κάθε σύνδεση.',
  },
  {
    title: 'Δίκτυα χαλκού',
    text: 'Δομημένη καλωδίωση, τηλεφωνία και συντήρηση legacy υποδομών.',
  },
  {
    title: 'Δίκτυα LAN',
    text: 'Τοπικά δίκτυα για επιχειρήσεις, ξενοδοχεία και κατοικίες.',
  },
];

const HomePage = () => {
  const [active, setActive] = useState(null);

  return (
    <>
      {/* React 19 hoists these into <head> */}
      <title>Synapse Networks | Οπτικές ίνες και δομημένη καλωδίωση</title>
      <meta
        name="description"
        content="Μελέτη, σχεδιασμός και εγκατάσταση δικτύων οπτικών ινών, χαλκού και LAN για επιχειρήσεις, ξενοδοχεία και παρόχους."
      />

      <header className="sn-nav">
        <div className="sn-wrap sn-nav-inner">
          <a href="#top" className="sn-brand">Synapse Networks</a>
          <nav aria-label="Κύρια πλοήγηση">
            <a href="#services">Υπηρεσίες</a>
            <a href="#projects">Έργα</a>
            <a href="#contact" className="sn-nav-cta">Επικοινωνία</a>
          </nav>
        </div>
      </header>

      <main id="top">
        <section className="sn-hero">
          <div className="sn-wrap sn-hero-grid">
            <div>
              <h1>Δίκτυα οπτικών ινών και καλωδίωσης, από τη μελέτη έως την παράδοση</h1>
              <p className="sn-lead">
                Η Synapse Networks Ο.Ε. σχεδιάζει και υλοποιεί τηλεπικοινωνιακές υποδομές για
                επιχειρήσεις, ξενοδοχεία και παρόχους.
              </p>
              <div className="sn-actions">
                <a href="#contact" className="sn-btn sn-btn-primary">Ζητήστε προσφορά</a>
                <a href="#projects" className="sn-btn sn-btn-ghost">Δείτε τα έργα μας</a>
              </div>
            </div>

            {/* An OTDR trace: the measurement we hand over after every fiber job */}
            <svg
              className="sn-trace"
              viewBox="0 0 600 260"
              role="img"
              aria-label="Γράφημα μέτρησης OTDR οπτικής ίνας"
            >
              <defs>
                <pattern id="grid" width="50" height="40" patternUnits="userSpaceOnUse">
                  <path d="M50 0H0V40" fill="none" stroke="currentColor" strokeWidth="1" />
                </pattern>
              </defs>
              <rect width="600" height="260" fill="url(#grid)" className="sn-trace-grid" />
              <path
                pathLength="1"
                className="sn-trace-line"
                d="M0 50 L90 62 L96 38 L99 76 L220 100 L226 94 L229 122 L360 146 L366 118 L369 164 L520 198 L526 150 L529 232 L600 234"
              />
            </svg>
          </div>
        </section>

        <section id="services" className="sn-section">
          <div className="sn-wrap sn-about">
            <img
              src="images/optiki_ina_3.jpg"
              alt="Δέσμη οπτικών ινών"
              width="480"
              height="360"
              loading="lazy"
            />
            <div>
              <h2>Τι αναλαμβάνουμε</h2>
              <p>
                Πιστοποιημένοι τεχνικοί με πολυετή εμπειρία σε επιχειρηματικούς και ξενοδοχειακούς
                χώρους και σε έργα παρόχων. Κάθε έργο περιλαμβάνει μελέτη, προσαρμοσμένη τεχνική
                πρόταση και εγκατάσταση με επαγγελματικό εξοπλισμό.
              </p>
            </div>
          </div>
          <div className="sn-wrap sn-services">
            {services.map((s) => (
              <div key={s.title} className="sn-service">
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="projects" className="sn-section sn-section-alt">
          <div className="sn-wrap">
            <h2>Τα έργα μας</h2>
            <div className="sn-gallery">
              {projectImages.map((src, i) => (
                <button
                  key={src}
                  type="button"
                  className="sn-thumb"
                  onClick={() => setActive(src)}
                  aria-label={`Μεγέθυνση φωτογραφίας έργου ${i + 1}`}
                >
                  <img src={src} alt={`Έργο ${i + 1}`} loading="lazy" />
                </button>
              ))}
            </div>
          </div>
        </section>

        <section id="contact" className="sn-section">
          <div className="sn-wrap sn-contact">
            <div>
              <h2>Ζητήστε προσφορά</h2>
              <p>
                Πείτε μας για το έργο σας και θα επικοινωνήσουμε μαζί σας για να συζητήσουμε τις
                επιλογές και να κανονίσουμε ραντεβού.
              </p>
              <p>
                <a href="mailto:info@synapse-networks.gr">info@synapse-networks.gr</a>
              </p>
            </div>
            <ContactUs />
          </div>
        </section>
      </main>

      <footer className="sn-footer">
        <div className="sn-wrap">
          © {new Date().getFullYear()} Synapse Networks Ο.Ε.
        </div>
      </footer>

      <Modal show={!!active} onHide={() => setActive(null)} centered size="xl">
        <Modal.Body className="p-0">
          {active && <img src={active} alt="Φωτογραφία έργου" className="sn-lightbox" />}
        </Modal.Body>
      </Modal>
    </>
  );
};

export default HomePage;
