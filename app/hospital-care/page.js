import "../care.css";

export const metadata = {
  title: "Hospital Care | Tairua Residential Care",
  description:
    "Round-the-clock nursing care at Tairua Residential Care, delivered with warmth and dignity for people with higher health needs.",
};

export default function Page() {
  return (
    <>
      <section className="page-banner" aria-label="Hospital care">
        <p className="page-banner__eyebrow">Our Care</p>
        <h1 className="page-banner__title">Hospital Care</h1>
        <p className="page-banner__sub">
          Round-the-clock nursing care for people with higher health needs —
          delivered with warmth, skill and dignity.
        </p>
      </section>

      <div className="page">
        <section className="care-intro">
          <p className="care-intro__lead">
            Hospital-level care is for people who need more support than a rest
            home can provide, with nursing care available at every hour of the day
            and night.
          </p>
          <p>
            Our nursing team looks after residents with ongoing health conditions,
            recovery after illness or surgery, and more complex needs. Care is
            planned around the individual and reviewed as things change, working
            closely with each person&apos;s doctor and the people who love them.
          </p>
          <p>
            For some, hospital-level care is a long-term home. For others it is a
            period of closer support before easing back to a lighter level of
            care. Either way, the focus stays the same — comfort, safety and
            genuine kindness.
          </p>
        </section>

        <section className="care-features">
          <div className="care-features__head">
            <p className="care-features__eyebrow">How we care</p>
            <h2 className="care-features__title">
              Skilled nursing, close at hand
            </h2>
          </div>

          <div className="care-grid">
            <article className="care-card">
              <div className="care-card__icon" aria-hidden="true">✚</div>
              <h3 className="care-card__title">Nursing, day and night</h3>
              <p className="care-card__text">
                Our nursing team is on hand around the clock to monitor health,
                respond quickly to changes and provide steady, reassuring support
                whenever it is needed.
              </p>
            </article>

            <article className="care-card">
              <div className="care-card__icon" aria-hidden="true">✦</div>
              <h3 className="care-card__title">A plan for each resident</h3>
              <p className="care-card__text">
                Every person has a care plan shaped around their health, routines
                and wishes — reviewed regularly and adjusted as their needs change
                over time.
              </p>
            </article>

            <article className="care-card">
              <div className="care-card__icon" aria-hidden="true">℞</div>
              <h3 className="care-card__title">Medicines managed safely</h3>
              <p className="care-card__text">
                Registered nurses oversee medications and health monitoring,
                working alongside prescribing doctors to keep everything accurate
                and under careful watch.
              </p>
            </article>

            <article className="care-card">
              <div className="care-card__icon" aria-hidden="true">♥</div>
              <h3 className="care-card__title">Comfort and dignity</h3>
              <p className="care-card__text">
                From pain relief to emotional support and compassionate end-of-life
                care, we focus on comfort, respect and the wellbeing of residents
                and their families.
              </p>
            </article>
          </div>
        </section>

        <section className="care-faq" aria-label="Hospital care questions">
          <div className="care-faq__head">
            <p className="care-faq__eyebrow">Good to know</p>
            <h2 className="care-faq__title">Common questions</h2>
          </div>

          <details className="care-faq__item">
            <summary className="care-faq__q">
              What health needs can you support?
            </summary>
            <p className="care-faq__a">
              Our team cares for people with ongoing health conditions, those
              recovering after illness or surgery, more complex needs such as wound
              care, and residents needing palliative support. Each resident has a
              care plan written around their own situation.
            </p>
          </details>

          <details className="care-faq__item">
            <summary className="care-faq__q">How are medicines handled?</summary>
            <p className="care-faq__a">
              Registered nurses are responsible for administering and monitoring
              medications, in close contact with each resident&apos;s doctor. This
              keeps medicines accurate, well recorded and carefully reviewed.
            </p>
          </details>

          <details className="care-faq__item">
            <summary className="care-faq__q">
              Can the level of care change over time?
            </summary>
            <p className="care-faq__a">
              Yes. Needs often shift, and we plan for that. When closer support is
              no longer required, a resident may move to a lighter level of care;
              if more support becomes necessary, we adjust the care plan with the
              resident, their family and their health team.
            </p>
          </details>

          <details className="care-faq__item">
            <summary className="care-faq__q">
              How do we find out if it is the right fit?
            </summary>
            <p className="care-faq__a">
              The level of care a person needs is usually confirmed through a needs
              assessment. If you are unsure where to start, get in touch — we can
              talk you through the options and the next steps without any pressure.
            </p>
          </details>
        </section>

        <div className="care-cta">
          <h2 className="care-cta__title">Talk to us about hospital-level care</h2>
          <p className="care-cta__sub">
            If you are considering hospital-level care for yourself or someone you
            love, we are here to help you understand what it involves and whether
            Tairua is the right home.
          </p>
          <div className="care-cta__row">
            <a className="care-cta__btn care-cta__btn--solid" href="/contact-us">
              Get in touch
            </a>
            <a className="care-cta__btn care-cta__btn--ghost" href="/moving-in">
              How moving in works
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
