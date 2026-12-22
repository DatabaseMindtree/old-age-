/* eslint-disable @next/next/no-img-element */
import "./jijo.css";

export const metadata = {
  title: "Jijo John — Founder & CEO | Tairua Residential Care",
  description:
    "Jijo John is a healthcare entrepreneur and clinical educator known for his leadership in nursing workforce development, healthcare quality and professional regulation.",
};

export default function Page() {
  return (
    <>
      {/* ---- Hero ---- */}
      <section className="profile-hero">
        <div className="profile-hero__inner">
          <div className="profile-hero__photo">
            <img
              src="/people/JijoCEO.webp"
              alt="Jijo John, Founder &amp; CEO of Mindtree Nursing Solutions"
            />
          </div>
          <div className="profile-hero__text">
            <p className="profile-hero__eyebrow">Founder &amp; CEO</p>
            <h1 className="profile-hero__name">Jijo John</h1>
            <p className="profile-hero__tagline">
              A leader shaping New Zealand&rsquo;s nursing workforce
            </p>
            <ul className="profile-creds">
              <li className="profile-cred">
                <strong>Founder &amp; CEO</strong>
                <span>Mindtree Nursing Solutions</span>
              </li>
              <li className="profile-cred">
                <strong>OSCE Instructor</strong>
                <span>For internationally qualified nurses</span>
              </li>
              <li className="profile-cred">
                <strong>BSc Nursing</strong>
                <span>NTR University, India</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* ---- Profile ---- */}
      <section className="profile-bio">
        <div className="profile-bio__inner">
          <p className="profile-bio__eyebrow">Profile</p>
          <h2 className="profile-bio__title">About Jijo John</h2>
          <p>
            Jijo John is a healthcare entrepreneur and clinical educator known
            for his leadership in nursing workforce development, healthcare
            quality and professional regulation. With more than 16 years of
            international clinical experience across India, the UAE and New
            Zealand, he brings a rare combination of frontline expertise,
            governance capability and a strong commitment to public safety.
          </p>
          <p>
            He holds a Bachelor of Science in Nursing from NTR University, India,
            and has practised extensively in critical care, surgical,
            orthopaedic, aged care and cardiac / catheterisation laboratory
            services. His senior nursing experience in the UAE &mdash; including
            Charge Nurse responsibilities &mdash; provided him with deep exposure
            to international quality standards and JCI-aligned clinical
            governance.
          </p>
          <p>
            Since relocating to New Zealand in 2020, Jijo has continued his
            clinical practice while founding Mindtree Nursing Solutions, where he
            serves as Founder and CEO. He is a recognised OSCE instructor,
            supporting internationally qualified nurses to meet New
            Zealand&rsquo;s clinical, communication and cultural safety
            standards. Through Mindtree, he leads strategic planning, staff
            development, financial management, clinical education, quality
            assurance and organisational growth &mdash; contributing to a safe
            and competent nursing workforce.
          </p>
        </div>
      </section>

      {/* ---- Honours & Awards ---- */}
      <section className="profile-awards">
        <div className="profile-awards__inner">
          <p className="profile-awards__eyebrow">Recognition</p>
          <h2 className="profile-awards__title">Honours &amp; Awards</h2>
          <p className="profile-awards__lead">
            His contributions to the profession have been recognised through
            multiple honours.
          </p>
          <div className="profile-awards__grid">
            <article className="profile-award">
              <span className="profile-award__icon" aria-hidden="true">🏅</span>
              <h3 className="profile-award__title">Best Male Nurse Award</h3>
              <p className="profile-award__org">Malayalam FM</p>
            </article>
            <article className="profile-award">
              <span className="profile-award__icon" aria-hidden="true">🏅</span>
              <h3 className="profile-award__title">Community Nursing Award</h3>
              <p className="profile-award__org">Auckland Malayalee Samajam</p>
            </article>
            <article className="profile-award">
              <span className="profile-award__icon" aria-hidden="true">🏅</span>
              <h3 className="profile-award__title">UAE Golden Visa</h3>
              <p className="profile-award__org">
                Recognising his international professional &amp; business profile
              </p>
            </article>
          </div>
          <p className="profile-awards__close">
            Driven by a commitment to clinical excellence, public safety and
            culturally responsive care, Jijo continues to influence nursing
            education, workforce capability and healthcare quality across New
            Zealand.
          </p>
        </div>
      </section>
    </>
  );
}
