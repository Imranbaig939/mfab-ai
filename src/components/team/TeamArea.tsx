
import Link from 'next/link'
import React from 'react'

export default function TeamArea() {
  return (
    <section className="wionabout-section1 wiondefault-bg">
      <div className="container">
        <div className="wionsection-title center">
          <div className="wionsub-title aos-init" data-aos-delay="400" data-aos="fade-up">
            <p>We're a team of creative minds</p>
          </div>
          <h1 className="aos-init" data-aos-delay="500" data-aos="fade-up">Our team</h1>
        </div>
        <div className="row">
          <div className="col-xxl-3 col-lg-6 col-md-6">
            <Link href="/single-team">
              <div className="wionteam-wrap aos-init" data-aos-delay="100" data-aos="fade-up">
                <div className="wionteam-thumb">
                  <img src="assets/images/team/team1.png" alt="Thumb" />
                </div>
                <div className="wionteam-content">
                  <h4>Ava Reynolds</h4>
                  <p>Creative Director</p>
                </div>
              </div>
            </Link>
          </div>
          <div className="col-xxl-3 col-lg-6 col-md-6">
            <Link href="/single-team">
              <div className="wionteam-wrap aos-init" data-aos-delay="200" data-aos="fade-up">
                <div className="wionteam-thumb">
                  <img src="assets/images/team/team2.png" alt="Thumb" />
                </div>
                <div className="wionteam-content">
                  <h4>Leo Martinez</h4>
                  <p>Lead UI/UX Designer</p>
                </div>
              </div>
            </Link>
          </div>
          <div className="col-xxl-3 col-lg-6 col-md-6">
            <Link href="/single-team">
              <div className="wionteam-wrap aos-init" data-aos-delay="300" data-aos="fade-up">
                <div className="wionteam-thumb">
                  <img src="assets/images/team/team3.png" alt="Thumb" />
                </div>
                <div className="wionteam-content">
                  <h4>Ethan Brooks</h4>
                  <p>Head of Development</p>
                </div>
              </div>
            </Link>
          </div>
          <div className="col-xxl-3 col-lg-6 col-md-6">
            <Link href="/single-team">
              <div className="wionteam-wrap aos-init" data-aos-delay="400" data-aos="fade-up">
                <div className="wionteam-thumb">
                  <img src="assets/images/team/team4.png" alt="Thumb" />
                </div>
                <div className="wionteam-content">
                  <h4>Miles Turner</h4>
                  <p>Webflow Expert</p>
                </div>
              </div>
            </Link>
          </div>
          <div className="col-xxl-3 col-lg-6 col-md-6">
            <Link href="/single-team">
              <div className="wionteam-wrap aos-init" data-aos-delay="500" data-aos="fade-up">
                <div className="wionteam-thumb">
                  <img src="assets/images/team/team5.png" alt="Thumb" />
                </div>
                <div className="wionteam-content">
                  <h4>Noah Kim</h4>
                  <p>Digital Marketing Manager</p>
                </div>
              </div>
            </Link>
          </div>
          <div className="col-xxl-3 col-lg-6 col-md-6">
            <Link href="/single-team">
              <div className="wionteam-wrap aos-init" data-aos-delay="600" data-aos="fade-up">
                <div className="wionteam-thumb">
                  <img src="assets/images/team/team6.png" alt="Thumb" />
                </div>
                <div className="wionteam-content content2">
                  <h4>Content & Copy Lead</h4>
                  <p>Content & Copy Lead</p>
                </div>
              </div>
            </Link>

          </div>
          <div className="col-xxl-3 col-lg-6 col-md-6">
            <Link href="/single-team">
              <div className="wionteam-wrap aos-init" data-aos-delay="700" data-aos="fade-up">
                <div className="wionteam-thumb">
                  <img src="assets/images/team/team7.png" alt="Thumb" />
                </div>
                <div className="wionteam-content">
                  <h4>Sophie Lang</h4>
                  <p>Client Success Manager</p>
                </div>
              </div>
            </Link>
          </div>
          <div className="col-xxl-3 col-lg-6 col-md-6">
            <Link href="/single-team">
              <div className="wionteam-wrap aos-init" data-aos-delay="800" data-aos="fade-up">
                <div className="wionteam-thumb">
                  <img src="assets/images/team/team8.png" alt="Thumb" />
                </div>
                <div className="wionteam-content">
                  <h4>Adam Smith</h4>
                  <p>Interaction Designer</p>
                </div>
              </div>
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
