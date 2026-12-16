import "../care.css";

export const metadata = {
  title: "Rest Home Care | Tairua Residential Care",
  description:
    "Comfortable, supported living at Tairua Residential Care for people who value their independence but appreciate a helping hand close by.",
};

export default function Page() {
  return (
    <>
      <section className="page-banner" aria-label="Rest home care">
        <p className="page-banner__eyebrow">Our Care</p>
        <h1 className="page-banner__title">Rest Home Care</h1>
        <p className="page-banner__sub">
          Comfortable, supported living for people who value their independence —
          with a helping hand close by whenever it is needed.
        </p>
      </section>

      <div className="page">
        <section className="care-intro">
          <p className="care-intro__lead">
            Rest home care suits people who are still reasonably independent and
            mobile, yet welcome a little extra support through the day.
          </p>
          <p>
            Life here is built around what each resident can still do and enjoy.
            Everyday tasks like cooking, cleaning and laundry are quietly taken
            care of, so the days are free for company, interests and rest. When a
            hand is needed — with medicines, getting ready in the morning, or
            simply feeling safe — our team is close by and happy to help.
          </p>
          <p>
            Many of the people who live with us stay active, join in outings and
            keep up the hobbies they love. Our aim is a warm, settled home where
            independence is respected and no one has to manage on their own.
          </p>
        </section>

        <section className="care-features">
          <div className="care-features__head">
            <p className="care-features__eyebrow">What to expect</p>
            <h2 className="care-features__title">Everyday life, well supported</h2>
          </div>

          <div className="care-grid">
            <article className="care-card">
              <div className="care-card__icon" aria-hidden="true">♥</div>
              <h3 className="care-card__title">Help when you want it</h3>
              <p className="care-card__text">
                Gentle, respectful support with personal care, medicines and the
                small things that make a day easier — offered as much or as little
                as each person prefers.
              </p>
            </article>

            <article className="care-card">
              <div className="care-card__icon" aria-hidden="true">☵</div>
              <h3 className="care-card__title">The household taken care of</h3>
              <p className="care-card__text">
                Home-cooked meals, housekeeping, laundry and fresh bedding are all
                included, so residents can spend their energy on the things they
                enjoy most.
              </p>
            </article>

            <article className="care-card">
              <div className="care-card__icon" aria-hidden="true">☀</div>
              <h3 className="care-card__title">A friendly community</h3>
              <p className="care-card__text">
                Regular activities, shared meals, visits and outings make it easy
                to stay connected, try something new and enjoy good company close
                to home.
              </p>
            </article>

            <article className="care-card">
              <div className="care-card__icon" aria-hidden="true">✦</div>
              <h3 className="care-card__title">Staying steady and strong</h3>
              <p className="care-card__text">
                Simple steps — safe footwear, clear walkways and gentle exercise
                for strength and balance — help residents stay mobile and confident
                on their feet.
              </p>
            </article>
          </div>
        </section>

        <section className="care-faq" aria-label="Rest home care questions">
          <div className="care-faq__head">
            <p className="care-faq__eyebrow">Good to know</p>
            <h2 className="care-faq__title">Common questions</h2>
          </div>

          <details className="care-faq__item">
            <summary className="care-faq__q">Who is rest home care for?</summary>
            <p className="care-faq__a">
              It suits people who are mostly independent and able to move around,
              but who would value occasional help with things like medicines,
              personal care or staying safe. It can also be a good fit for anyone
              who feels isolated or is finding living alone harder than it once
              was.
            </p>
          </details>

          <details className="care-faq__item">
            <summary className="care-faq__q">What is included day to day?</summary>
            <p className="care-faq__a">
              All meals, housekeeping, laundry and bedding are provided, along with
              personal care and daily support whenever it is needed. Residents are
              also encouraged to take part in activities and gentle exercise that
              supports their wellbeing.
            </p>
          </details>

          <details className="care-faq__item">
            <summary className="care-faq__q">
              What is there to do each day?
            </summary>
            <p className="care-faq__a">
              There is a regular mix of activities, hobbies and outings, and we are
              always happy to shape the programme around the interests of the
              people who live here. Quiet time and privacy are just as welcome as
              joining in.
            </p>
          </details>

          <details className="care-faq__item">
            <summary className="care-faq__q">
              How do we arrange a visit?
            </summary>
            <p className="care-faq__a">
              The easiest way is to get in touch and arrange a time to come and see
              the home, meet the team and ask whatever is on your mind. We are glad
              to answer questions about care, daily life and the steps to moving
              in.
            </p>
          </details>
        </section>

        <div className="care-cta">
          <h2 className="care-cta__title">Come and see our home</h2>
          <p className="care-cta__sub">
            The best way to understand rest home care at Tairua is to visit. We
            would love to show you around and talk through what day-to-day life
            could look like.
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
