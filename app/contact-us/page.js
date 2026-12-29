import "./contact.css";

export const metadata = {
  title: "Contact | Tairua Residential Care",
};

export default function Page() {
  return (
    <>
      <section className="page-banner page-banner--contact">
        <p className="page-banner__eyebrow">Contact</p>
        <h1 className="page-banner__title">Let us help you explore your next step</h1>
        <p className="page-banner__sub">
          Whether you are beginning to look at care options or need to discuss an
          upcoming move, we welcome your enquiry.
        </p>
      </section>

      {/* Nurse on duty — 24/7 phone line */}
      <section className="nurse" aria-labelledby="nurse-title">
        <div className="nurse__inner">
          <div className="nurse__body">
            <h2 className="nurse__title" id="nurse-title">
              Nurse on duty — available 24/7
            </h2>
            <p className="nurse__text">
              If you have any concerns about your family member or a resident at
              Tairua Residential Care, you can call us at any time. Our nurse on
              duty is available 24 hours a day, 7 days a week, and will be happy
              to speak with you.
            </p>
          </div>
          <a
            className="nurse__phone"
            href="tel:+64211016110"
            aria-label="Call the nurse on duty: +64 21 101 6110"
          >
            <span aria-hidden="true">📞</span> +64 21 101 6110
          </a>
        </div>
      </section>

      <div className="page contact__grid">
        {/* Contact details */}
        <div className="contact__info">
          <h2 className="h-serif contact__h">Get in touch</h2>
          <p className="contact__intro">
            Contact us to talk about care needs, current availability or
            arranging a visit.
          </p>

          {/* Facility Manager */}
          <div className="contact__main">
            <span className="contact__main-label">Facility Manager</span>
            <p className="contact__main-name">Alysse</p>
            <a className="contact__main-phone" href="tel:+642108152080">
              +64 210 815 2080
            </a>
            <a
              className="contact__main-email"
              href="mailto:care@tairuaresidentialcare.co.nz"
            >
              care@tairuaresidentialcare.co.nz
            </a>
          </div>

          <ul className="contact__list">
            <li className="contact__item">
              <span className="contact__icon" aria-hidden="true">📍</span>
              <div>
                <span className="contact__label">Address</span>
                <span className="contact__value">7 Tui Terrace, Tairua 3508</span>
              </div>
            </li>
            <li className="contact__item">
              <span className="contact__icon" aria-hidden="true">📞</span>
              <div>
                <span className="contact__label">Telephone</span>
                <a className="contact__value contact__link" href="tel:078648720">
                  07 864 8720
                </a>
              </div>
            </li>
            <li className="contact__item">
              <span className="contact__icon" aria-hidden="true">✉️</span>
              <div>
                <span className="contact__label">Email</span>
                <a
                  className="contact__value contact__link"
                  href="mailto:care@tairuaresidentialcare.co.nz"
                >
                  care@tairuaresidentialcare.co.nz
                </a>
              </div>
            </li>
          </ul>

          <iframe
            className="contact__map"
            title="Tairua Residential Care location — 7 Tui Terrace, Tairua 3508"
            src="https://www.google.com/maps?q=7%20Tui%20Terrace%2C%20Tairua%203508%2C%20New%20Zealand&output=embed"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
          <a
            className="contact__map-link"
            href="https://maps.app.goo.gl/8XxPCsW2USY8of59A"
            target="_blank"
            rel="noopener noreferrer"
          >
            Open in Google Maps ↗
          </a>

          <div className="contact__more">
            <span className="contact__more-label">More information</span>
            <p className="contact__more-text">
              You can also find our contact, location and availability details
              through the Tairua Information Centre and on Eldernet’s aged-care
              listings.
            </p>
          </div>
        </div>

        {/* Enquiry form — embedded Zoho form */}
        <div className="contact__embed">
          <iframe
            className="contact__zoho"
            title="Make an enquiry"
            src="https://forms.zohopublic.in/mindtreenursingsolutions/form/Makeanenquiry/formperma/PVUeBKHbrSY4FcTvyNeAz0Y5i8PvlA7HKFC5AtxLAp8"
            loading="lazy"
          />
          <p className="contact__hint">
            Please include general enquiry details only. We can explain how to
            share detailed care information when we speak with you.
          </p>
        </div>
      </div>

      {/* FAQ */}
      <section className="section--muted faq">
        <div className="faq__inner">
          <p className="eyebrow">Good to Know</p>
          <h2 className="h-serif faq__title">Frequently asked questions</h2>

          <details className="faq__item">
            <summary>What types of care do you offer?</summary>
            <p>
              Tairua Residential Care offers rest home and hospital-level aged
              care. Contact us to discuss individual needs and whether our
              service is suitable.
            </p>
          </details>

          <details className="faq__item">
            <summary>Can we visit before making a decision?</summary>
            <p>
              Yes. Contact us to arrange a visit and discuss any particular
              questions you would like the team to cover.
            </p>
          </details>

          <details className="faq__item">
            <summary>How do we know which level of care is needed?</summary>
            <p>
              A needs assessment helps identify the appropriate level of support.
              Our team can explain what assessment information is needed when
              enquiring about a place.
            </p>
          </details>

          <details className="faq__item">
            <summary>Are places available now?</summary>
            <p>
              Availability changes. Please contact us for current information and
              to discuss your preferred timing.
            </p>
          </details>

          <details className="faq__item">
            <summary>How much does care cost?</summary>
            <p>
              Costs depend on the care arrangements, funding eligibility and any
              agreed additional services. Please contact us for current fee
              information. We will explain the charges relevant to the proposed
              admission before an agreement is signed.
            </p>
          </details>

          <details className="faq__item">
            <summary>How are family and whānau involved?</summary>
            <p>
              We encourage involvement according to the resident’s wishes and
              consent. Speak with us about preferred contacts, communication
              arrangements and participation in care discussions.
            </p>
          </details>
        </div>
      </section>
    </>
  );
}
