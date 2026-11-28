import { Link } from 'react-router-dom'

export function Seo({ title, description }) {
  return (
    <>
      <title>{title}</title>
      <meta name="description" content={description} />
    </>
  )
}

export function Head({ kicker, title, lead }) {
  return (
    <header className="head">
      <p className="kicker">{kicker}</p>
      <h1>{title}</h1>
      {lead && <p className="lead">{lead}</p>}
    </header>
  )
}

export function Cta() {
  return (
    <section className="cta">
      <div className="wrap cta-in">
        <div>
          <h2>Έχετε έργο στο μυαλό σας;</h2>
          <p>Πείτε μας τι χρειάζεστε και θα σας στείλουμε τεχνική πρόταση και προσφορά.</p>
        </div>
        <Link to="/epikoinonia" className="btn btn-p">Ζητήστε προσφορά</Link>
      </div>
    </section>
  )
}
