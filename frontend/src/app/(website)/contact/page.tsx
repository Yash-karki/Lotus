export const metadata = { title: "Contact" };
import { Intro, Photo, More } from "@/components/Editorial";
import Enquiry from "@/components/Enquiry";
import { hotel } from "@/data/hotel";
export default function Contact() {
  const { address, phone, email } = hotel.contact;
  return (
    <main className="paper">
      <Intro label="Guest enquiries" title="Let’s plan your visit.">
        A room preference, dinner with friends, or a special occasion. Tell us
        what you have in mind.
      </Intro>
      <section className="wrap contactEditorial">
        <div>
          <figure>
            <Photo photo="lounge" name="A table in the hotel lounge" priority />
            <figcaption>We look forward to welcoming you.</figcaption>
          </figure>
          <dl className="serviceTimes">
            <div>
              <dt>Arrival</dt>
              <dd>From 2 pm</dd>
            </div>
            <div>
              <dt>Departure</dt>
              <dd>By noon</dd>
            </div>
          </dl>
          {address && <p>{address}</p>}
          {phone && <a href={"tel:" + phone}>{phone}</a>}
          {email && <a href={"mailto:" + email}>{email}</a>}
          <More to="/faq">Before you arrive</More>
        </div>
        <div>
          <p className="kicker">Your message</p>
          <h2>How can we help?</h2>
          <p>
            Prepare an enquiry to send from your email app. Include dates and
            the number of guests if you’re planning a stay.
          </p>
          <Enquiry />
        </div>
      </section>
    </main>
  );
}
