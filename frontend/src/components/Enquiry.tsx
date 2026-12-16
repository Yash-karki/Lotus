"use client";
import { useState } from "react";
import { hotel } from "@/data/hotel";
export default function Enquiry() {
  const [draft, set] = useState("");
  return (
    <form
      onChange={() => set("")}
      onSubmit={(e) => {
        e.preventDefault();
        const f = new FormData(e.currentTarget);
        set(
          "Hello LOTUS,\n\n" +
            f.get("message") +
            "\n\n" +
            f.get("name") +
            "\n" +
            f.get("email"),
        );
      }}
    >
      <label>
        Your name
        <input required name="name" autoComplete="name" />
      </label>
      <label>
        Email
        <input required name="email" autoComplete="email" type="email" />
      </label>
      <label>
        Your enquiry
        <textarea rows={4} required maxLength={900} name="message" />
      </label>
      <button className="action">Prepare enquiry</button>
      {draft && (
        <div role="status">
          <p>
            Draft ready. Nothing has been sent.
            {!hotel.contact.email &&
              " Add the hotel’s email address in your mail app."}
          </p>
          <a
            className="more"
            href={
              "mailto:" +
              hotel.contact.email +
              "?subject=LOTUS%20enquiry&body=" +
              encodeURIComponent(draft)
            }
          >
            Open email app
          </a>
          <a
            className="back"
            download="lotus-enquiry.txt"
            href={"data:text/plain;charset=utf-8," + encodeURIComponent(draft)}
          >
            Download draft
          </a>
        </div>
      )}
    </form>
  );
}
