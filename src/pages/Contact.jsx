import { Seo, Head } from '../ui.jsx'
import ContactUs from '../ContactUs.jsx'

export default function Contact() {
  return (
    <>
      <Seo title="Επικοινωνία | Synapse Networks" description="Ζητήστε προσφορά για έργο οπτικών ινών, δομημένης καλωδίωσης ή LAN." />
      <div className="wrap">
        <Head kicker="Επικοινωνία" title="Ζητήστε προσφορά" />
        <div className="contact">
          <div>
            <p>
              Πείτε μας για το έργο σας και θα επικοινωνήσουμε μαζί σας για να συζητήσουμε τις
              επιλογές και να κανονίσουμε ραντεβού.
            </p>
            <p><a href="mailto:info@synapse-networks.gr">info@synapse-networks.gr</a></p>
          </div>
          <ContactUs />
        </div>
      </div>
    </>
  )
}
