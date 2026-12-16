export const metadata = { title: "Contact" };
import { Intro, More } from "@/components/Editorial";
import Enquiry from "@/components/Enquiry";
import { hotel } from "@/data/hotel";
export default function Contact() {
  const { address, phone, email } = hotel.contact;
  return (
    <main className="paper">
      <Intro label="Contact" title="Get in touch" />
      <div className="wrap detail contact">
        <div>
          <h2>Guest enquiries</h2>
          <p>
            For room preferences, dining or a special occasion, prepare a
            message to take to the hotel.
          </p>
          {address && <p>{address}</p>}
          {phone && <a href={"tel:" + phone}>{phone}</a>}
          {email && <a href={"mailto:" + email}>{email}</a>}
          <More to="/faq">Guest questions</More>
        </div>
        <Enquiry />
      </div>
    </main>
  );
}
