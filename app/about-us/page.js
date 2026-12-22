/* eslint-disable @next/next/no-img-element */
import "./about.css";

export const metadata = {
  title: "About Us | Tairua Residential Care",
};

export default function Page() {
  return (
    <>
      {/* ---- Hero ---- */}
      <section className="about-hero">
        <div className="about-hero__inner">
          <p className="about-hero__eyebrow">About Us</p>
          <h1 className="about-hero__title">Caring is what we do</h1>
          <p className="about-hero__tagline">
            True, heartfelt care — right here in Tairua
          </p>
        </div>
      </section>

      {/* ---- Our story ---- */}
      <section className="about-story">
        <div className="about-story__inner">
          <p className="about-story__eyebrow">Our Approach</p>
          <h2 className="about-story__title">Care built around the person</h2>
          <p className="about-story__lead">
            Giving our residents the quality of care they deserve takes genuine
            commitment — commitment that puts their wellbeing and quality of life
            first. The care our team gives every resident is the care they would
            give their own family, and we take that trust seriously.
          </p>
          <p>
            A person’s care needs are only one part of their story. The way they
            like to spend their morning, the people they love and the traditions
            they value all matter just as much.
          </p>
          <p>
            At Tairua Residential Care, our approach is to listen first and plan
            care around the individual. We support residents to make choices,
            keep their independence where possible and stay involved in
            decisions as their needs change.
          </p>
          <p>
            We recognise the place of family and whānau while respecting each
            resident’s preferences, privacy and consent. Clear information and an
            approachable team help everyone understand what is happening and
            raise questions early.
          </p>
        </div>
      </section>

      {/* ---- What we provide ---- */}
      <section className="about-care">
        <div className="about-care__inner">
          <p className="about-care__eyebrow">Our Care</p>
          <h2 className="about-care__title">Specialist care, close to home</h2>
          <p>
            We are a residential aged care home for the Tairua and wider
            Coromandel community, providing both rest home and hospital-level
            care under one roof. Residents who need a little help with daily
            living and those with higher clinical needs can be cared for in the
            same familiar place as their needs change.
          </p>
          <p>
            Our nursing and care team is committed to providing the very best in
            day-to-day care. On-going training and skills development help keep
            our team up with modern care practices, so residents are well looked
            after at all times.
          </p>
          <p>
            Alongside long-term care, we offer respite and short stays for those
            who need care for a planned period, and compassionate palliative care
            with dignity and comfort.
          </p>
        </div>
      </section>

      {/* ---- Stats band ---- */}
      <section className="about-stats">
        <div className="about-stat">
          <span className="about-stat__num">44</span>
          <span className="about-stat__label">Beds in our care home</span>
        </div>
        <div className="about-stat">
          <span className="about-stat__num">24/7</span>
          <span className="about-stat__label">On-site nursing care</span>
        </div>
        <div className="about-stat">
          <span className="about-stat__num">Rest &amp; Hospital</span>
          <span className="about-stat__label">Levels of care provided</span>
        </div>
        <div className="about-stat">
          <span className="about-stat__num">Respite</span>
          <span className="about-stat__label">Short stays welcome</span>
        </div>
      </section>

      {/* ---- Leadership profile card ---- */}
      <section className="about-profile">
        <div className="about-profile__head">
          <p className="about-profile__eyebrow">Leadership</p>
          <h2 className="about-profile__title">Meet our leadership</h2>
        </div>
        <a
          className="profile-card"
          href="/jijo-john"
          aria-label="View Jijo John’s full profile"
        >
          <div className="profile-card__media">
            <span className="profile-card__badge">Profile</span>
            <img
              className="profile-card__img"
              src="/people/JijoCEO.webp"
              alt="Jijo John, Founder & CEO of Mindtree Nursing Solutions"
            />
          </div>
          <div className="profile-card__body">
            <h3 className="profile-card__name">Jijo John</h3>
            <span className="profile-card__btn">View Full Profile →</span>
          </div>
        </a>
      </section>

      {/* ---- Gallery ---- */}
      <section className="about-gallery" id="gallery">
        {/* ---- Video tour (autoplaying, muted) — top of the gallery ---- */}
        <div className="about-videos">
          <div className="about-videos__head">
            <p className="about-videos__eyebrow">Watch</p>
            <h3 className="about-videos__title">Video tour</h3>
            <p className="about-videos__sub">
              A short look around our home, our grounds and everyday life here in
              Tairua. Tap any clip to turn the sound on.
            </p>
          </div>
          <div className="about-videos__grid">
            <figure className="about-video">
              <video
                className="about-video__media"
                src="/videos/V1.mp4"
                autoPlay
                muted
                loop
                playsInline
                controls
                preload="auto"
              />
              <figcaption className="about-video__cap">
                A walk through our home
              </figcaption>
            </figure>
            <figure className="about-video">
              <video
                className="about-video__media"
                src="/videos/V2.mp4"
                autoPlay
                muted
                loop
                playsInline
                controls
                preload="auto"
              />
              <figcaption className="about-video__cap">Around the grounds</figcaption>
            </figure>
            <figure className="about-video">
              <video
                className="about-video__media"
                src="/videos/V3.mp4"
                autoPlay
                muted
                loop
                playsInline
                controls
                preload="auto"
              />
              <figcaption className="about-video__cap">Life at Tairua</figcaption>
            </figure>
          </div>
        </div>

        <div className="about-gallery__head">
          <p className="about-gallery__eyebrow">Our Home</p>
          <h2 className="about-gallery__title">A glimpse of life in Tairua</h2>
          <p className="about-gallery__sub">
            Our care home and the harbour, bush and coastline that surround it.
            Tap any photo to enlarge.
          </p>
        </div>
        <div className="about-gallery__grid">
          <a className="about-gallery__item" href="#g1">
            <img src="/care/care-01.jpeg" alt="View over Tairua harbour from the care home" loading="lazy" />
            <span className="about-gallery__cap">Looking out over Tairua harbour</span>
          </a>
          <a className="about-gallery__item" href="#g2">
            <img src="/care/care-02.jpeg" alt="Tairua Residential Care and its grounds" loading="lazy" />
            <span className="about-gallery__cap">Our Tairua surroundings</span>
          </a>
          <a className="about-gallery__item" href="#g3">
            <img src="/care/care-03.jpeg" alt="Around Tairua Residential Care" loading="lazy" />
            <span className="about-gallery__cap">The care home grounds</span>
          </a>
          <a className="about-gallery__item" href="#g4">
            <img src="/care/care-04.jpeg" alt="Tairua Residential Care grounds" loading="lazy" />
            <span className="about-gallery__cap">Around our home</span>
          </a>
          <a className="about-gallery__item" href="#g5">
            <img src="/care/care-05.jpeg" alt="The front of Tairua Residential Care" loading="lazy" />
            <span className="about-gallery__cap">The front of our home</span>
          </a>
          <a className="about-gallery__item" href="#g6">
            <img src="/care/care-06.jpeg" alt="Around Tairua Residential Care" loading="lazy" />
            <span className="about-gallery__cap">Our care team</span>
          </a>
          <a className="about-gallery__item" href="#g7">
            <img src="/care/care-07.jpeg" alt="The Tairua setting" loading="lazy" />
            <span className="about-gallery__cap">The Tairua setting</span>
          </a>
          <a className="about-gallery__item" href="#g8">
            <img src="/care/care-08.jpeg" alt="Around Tairua Residential Care" loading="lazy" />
            <span className="about-gallery__cap">Around our home</span>
          </a>
          <a className="about-gallery__item" href="#g9">
            <img src="/care/care-09.jpeg" alt="Tairua Residential Care and surroundings" loading="lazy" />
            <span className="about-gallery__cap">Home and surroundings</span>
          </a>
          <a className="about-gallery__item" href="#g10">
            <img src="/care/care-10.jpeg" alt="Tairua harbour and the hills beyond our care home" loading="lazy" />
            <span className="about-gallery__cap">Across the harbour</span>
          </a>
          <a className="about-gallery__item" href="#g11">
            <img src="/care/care-11.jpeg" alt="The waterside outlook from Tairua Residential Care" loading="lazy" />
            <span className="about-gallery__cap">Our waterside outlook</span>
          </a>
          <a className="about-gallery__item" href="#g12">
            <img src="/care/care-12.jpeg" alt="Boats on the Tairua estuary near the care home" loading="lazy" />
            <span className="about-gallery__cap">Boats on the estuary</span>
          </a>
          <a className="about-gallery__item" href="#g13">
            <img src="/care/care-13.jpeg" alt="Gardens and greenery around Tairua Residential Care" loading="lazy" />
            <span className="about-gallery__cap">Gardens around our home</span>
          </a>
          <a className="about-gallery__item" href="#g14">
            <img src="/care/care-14.jpeg" alt="The coastal setting surrounding Tairua Residential Care" loading="lazy" />
            <span className="about-gallery__cap">Our coastal setting</span>
          </a>
          <a className="about-gallery__item" href="#g15">
            <img src="/care/care-15.jpeg" alt="A quiet corner of the Tairua grounds" loading="lazy" />
            <span className="about-gallery__cap">A quiet corner</span>
          </a>
          <a className="about-gallery__item" href="#g16">
            <img src="/care/care-16.jpeg" alt="Wide views over Tairua from the care home" loading="lazy" />
            <span className="about-gallery__cap">Wide Tairua views</span>
          </a>
          <a className="about-gallery__item" href="#g17">
            <img src="/care/care-17.jpeg" alt="The harbour and township of Tairua" loading="lazy" />
            <span className="about-gallery__cap">Harbour and township</span>
          </a>
        </div>

        {/* Pure-CSS lightbox overlays (no JS) */}
        <a className="about-lightbox" id="g1" href="#gallery"><img src="/care/care-01.jpeg" alt="View over Tairua harbour from the care home" /></a>
        <a className="about-lightbox" id="g2" href="#gallery"><img src="/care/care-02.jpeg" alt="Tairua Residential Care and its grounds" /></a>
        <a className="about-lightbox" id="g3" href="#gallery"><img src="/care/care-03.jpeg" alt="Around Tairua Residential Care" /></a>
        <a className="about-lightbox" id="g4" href="#gallery"><img src="/care/care-04.jpeg" alt="Tairua Residential Care grounds" /></a>
        <a className="about-lightbox" id="g5" href="#gallery"><img src="/care/care-05.jpeg" alt="The front of Tairua Residential Care" /></a>
        <a className="about-lightbox" id="g6" href="#gallery"><img src="/care/care-06.jpeg" alt="Around Tairua Residential Care" /></a>
        <a className="about-lightbox" id="g7" href="#gallery"><img src="/care/care-07.jpeg" alt="The Tairua setting" /></a>
        <a className="about-lightbox" id="g8" href="#gallery"><img src="/care/care-08.jpeg" alt="Around Tairua Residential Care" /></a>
        <a className="about-lightbox" id="g9" href="#gallery"><img src="/care/care-09.jpeg" alt="Tairua Residential Care and surroundings" /></a>
        <a className="about-lightbox" id="g10" href="#gallery"><img src="/care/care-10.jpeg" alt="Tairua harbour and the hills beyond our care home" /></a>
        <a className="about-lightbox" id="g11" href="#gallery"><img src="/care/care-11.jpeg" alt="The waterside outlook from Tairua Residential Care" /></a>
        <a className="about-lightbox" id="g12" href="#gallery"><img src="/care/care-12.jpeg" alt="Boats on the Tairua estuary near the care home" /></a>
        <a className="about-lightbox" id="g13" href="#gallery"><img src="/care/care-13.jpeg" alt="Gardens and greenery around Tairua Residential Care" /></a>
        <a className="about-lightbox" id="g14" href="#gallery"><img src="/care/care-14.jpeg" alt="The coastal setting surrounding Tairua Residential Care" /></a>
        <a className="about-lightbox" id="g15" href="#gallery"><img src="/care/care-15.jpeg" alt="A quiet corner of the Tairua grounds" /></a>
        <a className="about-lightbox" id="g16" href="#gallery"><img src="/care/care-16.jpeg" alt="Wide views over Tairua from the care home" /></a>
        <a className="about-lightbox" id="g17" href="#gallery"><img src="/care/care-17.jpeg" alt="The harbour and township of Tairua" /></a>
      </section>

      {/* ---- Facilities, access & daily life ---- */}
      <section className="about-facilities">
        <div className="about-facilities__head">
          <p className="about-facilities__eyebrow">Facilities &amp; Daily Life</p>
          <h2 className="about-facilities__title">Our setting, access and everyday life</h2>
        </div>
        <div className="about-facilities__grid">
          <article className="about-fac">
            <span className="about-fac__icon" aria-hidden="true">📍</span>
            <h3 className="about-fac__title">The setting &amp; access</h3>
            <p className="about-fac__text">
              Single-level buildings close to central Tairua and the waterfront
              and harbour. The home has a wheelchair-accessible entrance, on-site
              parking and accessible restrooms.
            </p>
          </article>
          <article className="about-fac">
            <span className="about-fac__icon" aria-hidden="true">✅</span>
            <h3 className="about-fac__title">Care &amp; certification</h3>
            <p className="about-fac__text">
              We provide rest home care and geriatric hospital-level (medical)
              care. Our current certification runs for 36 months, through 8 June
              2028.
            </p>
          </article>
          <article className="about-fac">
            <span className="about-fac__icon" aria-hidden="true">🎉</span>
            <h3 className="about-fac__title">Daily life &amp; activities</h3>
            <p className="about-fac__text">
              Residents enjoy a full social calendar — happy hour, sing-a-longs,
              indoor bowls, petanque, board games and craft, plus regular outings
              and a much-loved resident cat.
            </p>
          </article>
        </div>
      </section>

      {/* ---- Our next chapter ---- */}
      <section className="about-next">
        <div className="about-next__inner">
          <p className="about-next__eyebrow">Our Next Chapter</p>
          <h2 className="about-next__title">A new chapter for Tairua</h2>
          <p>
            Tairua Residential Care is managed by a new management team. The
            management’s priorities are resident wellbeing, capable clinical
            leadership, staff support and clear communication with the people who
            use and deliver our services.
          </p>

          <figure className="about-message">
            <blockquote className="about-message__quote">
              “As a New Zealand registered nurse with experience in clinical
              care, leadership and nursing education, I value care that takes
              time to understand the person. My focus for Tairua is to work with
              the care team to support residents’ wellbeing, listen to families
              and whānau, and build a service where concerns are heard and
              followed up. I look forward to getting to know the residents, staff
              and wider Tairua community.”
            </blockquote>
            <figcaption className="about-message__by">
              <a className="about-message__by-link" href="/jijo-john">
                — Jijo John
              </a>
            </figcaption>
          </figure>
        </div>
      </section>
    </>
  );
}
