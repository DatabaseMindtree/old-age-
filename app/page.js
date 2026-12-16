/* eslint-disable @next/next/no-img-element */
import "./home.css";

export default function Page() {
  return (
    <main>
      {/* ---- Christmas pop-up (shows once, on a visitor's first home visit) ---- */}
      {/* Default checked = hidden; the inline script below reveals it only on the first visit. */}
      <input type="checkbox" id="xmas-popup" className="xmas-toggle" defaultChecked />
      <script
        dangerouslySetInnerHTML={{
          __html:
            "(function(){try{var k='tairua_xmas_popup_2026';if(!localStorage.getItem(k)){localStorage.setItem(k,'1');var c=document.getElementById('xmas-popup');if(c){c.checked=false;}}}catch(e){}})();",
        }}
      />
      <div className="xmas-overlay">
        <label htmlFor="xmas-popup" className="xmas-backdrop" aria-label="Close" />
        <div className="xmas-modal" role="dialog" aria-label="Season's greetings from Tairua Residential Care">
          <label htmlFor="xmas-popup" className="xmas-close" aria-label="Close">
            ×
          </label>
          <div className="xmas-modal__body">
            <h2 className="xmas-modal__title">Merry Christmas from Tairua</h2>
            <p className="xmas-modal__text">
              Wishing you and your family a safe and happy Christmas.
            </p>
            <a className="xmas-modal__cta" href="/contact-us">
              Arrange a Visit
            </a>
          </div>
        </div>
      </div>

      {/* ---- Hero slideshow (auto-rotating, pure CSS) ---- */}
      <section className="hero" aria-label="Featured">
        <div className="hero__slides">
          <div className="hero__slide hero__slide--1">
            <img className="hero__img" src="/ban/banner-01.jpeg" alt="An older couple enjoying an active day outdoors together" />
            <div className="hero__overlay" />
          </div>
          <div className="hero__slide hero__slide--2">
            <img className="hero__img" src="/ban/banner-02.jpeg" alt="A Tairua carer sharing a warm moment with a resident" />
            <div className="hero__overlay" />
          </div>
          <div className="hero__slide hero__slide--3">
            <img className="hero__img" src="/ban/banner-03.jpeg" alt="A nurse supporting a smiling resident at Tairua Residential Care" />
            <div className="hero__overlay" />
          </div>
        </div>

        <div className="hero__caption">
          <h1 className="hero__title">Tairua Residential Care</h1>
          <p className="hero__tagline">A place you can call home</p>
          <a className="hero__cta" href="/contact-us">Arrange a Visit</a>
        </div>

        <div className="hero__dots" aria-hidden="true">
          <span className="hero__dot hero__dot--1" />
          <span className="hero__dot hero__dot--2" />
          <span className="hero__dot hero__dot--3" />
        </div>
      </section>

      {/* ---- Our Services intro (heading left, text right) ---- */}
      <section className="intro">
        <div className="intro__left">
          <h2 className="intro__title">Our Care</h2>
          <a className="btn-pill" href="/contact-us">Enquire About Care</a>
        </div>
        <div className="intro__right">
          <p>
            Welcome to Tairua Residential Care, a 44-bed home in Tairua on the
            Coromandel Peninsula — including 32 rest home care beds — where we are
            dedicated to providing rest home and hospital-level care in a warm and
            welcoming environment. Our team
            is here around the clock to support the well-being and comfort of
            every resident. We believe good care begins with knowing the person —
            their routines, preferences and the people who matter to them — so
            each resident feels valued, respected and genuinely at home.
          </p>
        </div>
      </section>

      {/* ---- Mission statement ---- */}
      <section className="mission" aria-label="Our mission">
        <div className="mission__inner">
          <p className="mission__eyebrow">Our Mission</p>
          <blockquote className="mission__quote">
            Our mission is to assist residents respectfully and with dignity; to
            safely enjoy life, love and laughter in their own way, time and
            space.
          </blockquote>
        </div>
      </section>

      {/* ---- Services cards ---- */}
      <section className="services">
        <div className="services__grid">
          <article className="svc-card">
            <span className="svc-card__icon" aria-hidden="true">🏡</span>
            <h3 className="svc-card__title">Rest Home Care</h3>
            <p className="svc-card__text">
              Everyday support with the comforts of home, so residents keep their
              routines and independence while help is always close at hand.
            </p>
          </article>
          <article className="svc-card">
            <span className="svc-card__icon" aria-hidden="true">🩺</span>
            <h3 className="svc-card__title">Hospital-Level Care</h3>
            <p className="svc-card__text">
              A higher level of nursing care for those with greater health needs,
              delivered with dignity in familiar surroundings.
            </p>
          </article>
          <article className="svc-card">
            <span className="svc-card__icon" aria-hidden="true">🤝</span>
            <h3 className="svc-card__title">Respite &amp; Short Stays</h3>
            <p className="svc-card__text">
              Planned short-term stays that give family carers a break while
              residents enjoy good company and attentive support.
            </p>
          </article>
          <article className="svc-card">
            <span className="svc-card__icon" aria-hidden="true">🌿</span>
            <h3 className="svc-card__title">Palliative Care</h3>
            <p className="svc-card__text">
              Compassionate, comfort-focused care that honours each person and
              supports their family through every stage.
            </p>
          </article>
        </div>
        <div className="services__cta">
          <a className="btn-pill" href="/contact-us">Enquire Now</a>
        </div>
      </section>

      {/* ---- Facts band ---- */}
      <section className="stats">
        <div className="stat">
          <span className="stat__value">44</span>
          <span className="stat__label">Beds</span>
        </div>
        <div className="stat">
          <span className="stat__value">24/7</span>
          <span className="stat__label">Nursing Support</span>
        </div>
        <div className="stat">
          <span className="stat__value">Rest &amp; Hospital</span>
          <span className="stat__label">Levels of Care</span>
        </div>
        <div className="stat">
          <span className="stat__value">Tairua</span>
          <span className="stat__label">Coromandel Peninsula</span>
        </div>
      </section>

      {/* ---- Feature: medical support (image left, text right) ---- */}
      <section className="feature">
        <div className="feature__media">
          <img src="/ban/in-img01.jpeg" alt="Attentive medical care for a resident" />
        </div>
        <div className="feature__body">
          <h2 className="feature__title">Everyday Medical Support</h2>
          <p>
            Residents receive attentive medical care and personalised attention
            in the calm, familiar comfort of their own home. Registered nurses
            are on duty around the clock, concerns are addressed promptly, and
            regular doctor visits mean health needs are not just met but cared
            for thoughtfully. Our approach looks after physical well-being while
            keeping each person&rsquo;s emotional comfort at the centre.
          </p>
          <a className="link-arrow" href="/contact-us">Learn More</a>
        </div>
      </section>

      {/* ---- Life &amp; activities ---- */}
      <section className="activities">
        <h2 className="activities__heading">Life at Tairua</h2>
        <p className="activities__lead">
          Days are shaped around companionship and the things residents enjoy —
          gentle exercise, shared meals, and time spent together.
        </p>
        <div className="activities__grid">
          <article className="act-card">
            <div className="act-card__media">
              <img src="/ban/getin.jpeg" alt="Residents enjoying recreational activities" />
            </div>
            <div className="act-card__body">
              <h3 className="act-card__title">Recreational Activities</h3>
              <p>
                Gentle exercises, arts and crafts, board games, music and shared
                outings bring people together and lift the spirit through the day.
              </p>
            </div>
          </article>
          <article className="act-card">
            <div className="act-card__media">
              <img src="/ban/in-img02.jpeg" alt="A resident supported with movement and wellbeing" />
            </div>
            <div className="act-card__body">
              <h3 className="act-card__title">Movement &amp; Wellbeing</h3>
              <p>
                Support with mobility, strength and balance helps residents stay
                as active and independent as they comfortably can.
              </p>
            </div>
          </article>
        </div>
      </section>

      {/* ---- Meals on Wheels (community service) ---- */}
      <section className="meals">
        <div className="meals__inner">
          <div className="meals__body">
            <p className="meals__eyebrow">In-Home Support</p>
            <h2 className="meals__title">Meals on Wheels</h2>
            <p className="meals__tagline">Caring for our community, one meal at a time</p>
            <p className="meals__text">
              At Tairua Residential Care, we understand how important a nourishing
              meal is to your health, wellbeing and independence. Our Meals on
              Wheels service supports people living at home by providing meals
              delivered to their door.
            </p>
            <p className="meals__subhead">This service may be helpful for:</p>
            <ul className="meals__list">
              <li>Older people living independently at home</li>
              <li>People recovering from an illness or hospital stay</li>
              <li>People who find it difficult to prepare meals because of a health condition or disability</li>
              <li>Families and whānau looking for additional support for a loved one</li>
            </ul>
            <p className="meals__text">
              Our team can talk with you about meal options, dietary needs,
              delivery availability, costs and whether a referral is needed.
            </p>
          </div>

          <aside className="meals__card">
            <h3 className="meals__card-title">To find out more</h3>
            <ul className="meals__contact">
              <li>
                <span className="meals__ic" aria-hidden="true">📞</span>
                <a href="tel:078648720">07 864 8720</a>
              </li>
              <li>
                <span className="meals__ic" aria-hidden="true">📧</span>
                <a href="mailto:care@tairuaresidentialcare.co.nz">care@tairuaresidentialcare.co.nz</a>
              </li>
              <li>
                <span className="meals__ic" aria-hidden="true">📍</span>
                <span>7 Tui Terrace, Tairua 3508</span>
              </li>
            </ul>
            <a className="btn-pill" href="/contact-us">Contact Us</a>
            <p className="meals__managed">
              Tairua Residential Care is managed by a new management team.
            </p>
          </aside>
        </div>
      </section>

      {/* ---- A new chapter ---- */}
      <section className="note">
        <div className="note__inner">
          <p className="note__eyebrow">Our Next Chapter</p>
          <h2 className="note__title">A new chapter for Tairua</h2>
          <p className="note__text">
            Tairua Residential Care is now managed by a new management team. Our
            focus is care that respects each resident, clear communication with
            families and whānau, and support for the people delivering care.
          </p>
        </div>
      </section>
    </main>
  );
}
