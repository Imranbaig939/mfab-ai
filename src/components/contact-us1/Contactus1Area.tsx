import React from "react";
import ContactForm from "./ContactForm";

export default function Contactus1Area() {
  return (
    <section className="wionabout-section1 wiondefault-bg">
      <div className="container">
        <div className="wionsection-title center">
          <div
            className="wionsub-title aos-init"
            data-aos-delay="400"
            data-aos="fade-up"
          >
            <p>Connect With Us, We&apos;re Here to Help</p>
          </div>
          <h1 className="aos-init" data-aos-delay="500" data-aos="fade-up">
            Contact us
          </h1>
        </div>
        <div
          className="wioncontact-box aos-init"
          data-aos-delay="700"
          data-aos="fade-up"
        >
          <div className="wioncontact-title">
            <h4>Have a project in mind? Fill out the form below:</h4>
          </div>
          <ContactForm />
        </div>
      </div>
    </section>
  );
}
