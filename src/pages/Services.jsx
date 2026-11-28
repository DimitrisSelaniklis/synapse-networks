import { Seo, Head, Cta } from '../ui.jsx'

const blocks = [
  ['Οπτικές ίνες', 'FTTH, backbone και συνδέσεις υψηλών ταχυτήτων.', ['FTTH', 'Backbone', 'Τερματισμοί', 'Συγκολλήσεις', 'Μετρήσεις OTDR']],
  ['Δίκτυα χαλκού', 'Δομημένη καλωδίωση και συντήρηση υφιστάμενων υποδομών.', ['Δομημένη καλωδίωση', 'Τηλεφωνία', 'Legacy υποδομές']],
  ['Δίκτυα LAN', 'Τοπικά δίκτυα για κάθε τύπο χώρου.', ['Επιχειρήσεις', 'Ξενοδοχεία', 'Κατοικίες']],
]
const how = [
  'Μελέτη και σχεδιασμός τηλεπικοινωνιακών υποδομών',
  'Εξειδικευμένες τεχνικές προτάσεις προσαρμοσμένες στις ανάγκες σας',
  'Πιστοποιημένη εγκατάσταση με χρήση επαγγελματικού εξοπλισμού',
]

export default function Services() {
  return (
    <>
      <Seo title="Υπηρεσίες | Synapse Networks" description="Οπτικές ίνες FTTH και backbone, δίκτυα χαλκού και LAN για επιχειρήσεις, ξενοδοχεία και παρόχους." />
      <div className="wrap">
        <Head kicker="Υπηρεσίες" title="Εξειδίκευση σε δίκτυα" lead="Αναλαμβάνουμε κάθε έργο με επαγγελματισμό και τεχνογνωσία, από την πρώτη μελέτη έως την τελική παράδοση." />
        <div className="svc">
          {blocks.map(([t, d, items], i) => (
            <section key={t} className="svc-row">
              <span className="mono num">0{i + 1}</span>
              <div>
                <h2>{t}</h2>
                <p>{d}</p>
              </div>
              <ul className="chips-col">{items.map((x) => <li key={x}>{x}</li>)}</ul>
            </section>
          ))}
        </div>
        <section className="how">
          <h2>Πώς αναλαμβάνουμε ένα έργο</h2>
          <ul className="ticks">{how.map((x) => <li key={x}>{x}</li>)}</ul>
        </section>
      </div>
      <Cta />
    </>
  )
}
