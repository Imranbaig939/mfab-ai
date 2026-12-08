
import Link from 'next/link'
import React from 'react'
import { MFAB_LOGO_SRC } from '@/lib/brand'

export default function FooterThree() {
  return (
    <footer className="wionfooter-section">
    <div className="wionsection-padding bg-heading wiondefault-bg margin-30 mb-0">
      <div className="container">
        <div className="wioncta-wrap3">
          <div className="animation-container scroll3">
            <div className="wionhero-thumb4 box6">
              <img src="assets/images/cta/thumb1.png" alt="" />
            </div>
          </div>
          <div className="animation-container scroll4">
            <div className="wionhero-thumb4 thumb5 box7">
              <img src="assets/images/cta/thumb2.png" alt="" />
            </div>
          </div>
          <div className="wionsub-title title2 aos-init" data-aos-delay="400" data-aos="fade-up">
            <p>Get in Touch</p>
          </div>
          <h2 className="aos-init" data-aos-delay="500" data-aos="fade-up">We’re excited to collaborate <span>on your project idea!</span></h2>
          <div className="wioncta-btn mt-80 aos-init" data-aos-delay="600" data-aos="fade-up">
            <Link className="wiondefault-btn white-outline" href="/work">View our work
              <span className="wionbutton-icon">
              <img className="arry1" src="assets/images/svg/arrow-white.svg" alt="" />
              <img className="arry2" src="assets/images/svg/arrow-white.svg" alt="" />
            </span>
            </Link>
          </div>
        </div>
      </div>
    </div>
    <div className="footer-sticky">
      <div className="container">
        <div className="wionfooter-top">
          <div className="row">
            <div className="col-xl-6">
              <div className="wionfooter-textarea">
                <div className="wionsub-title">
                  <p>Get in touch</p>
                </div>
                <a href="mailto:imran.liaqut7@gmail.com">
                  <h2>imran.liaqut7@gmail.com</h2>
                </a>
              </div>
            </div>
            <div className="col-xl-5 offset-xl-1">
              <div className="wionfooter-menu-wraper pl-30">
                <div className="wionfooter-menu">
                  <h4>Navigation</h4>
                  <ul>
                    <li>
                      <Link href="/">Home</Link>
                    </li>
                    <li>
                      <Link href="/work">Work</Link>
                    </li>
                    <li>
                      <Link href="/about-01">About</Link>
                    </li>
                    <li>
                      <Link href="/service">Services</Link>
                    </li>
                    <li>
                      <Link href="/blog">Articles</Link>
                    </li>
                  </ul>
                </div>
                <div className="wionfooter-menu">
                  <h4>Other</h4>
                  <ul>
                    <li>
                      <Link href="/faq">FAQ</Link>
                    </li>
                    <li>
                      <Link href="/pricing">Pricing</Link>
                    </li>
                    <li>
                      <Link href="/team">Team</Link>
                    </li>
                    <li>
                      <Link href="/contact-us1">Contact</Link>
                    </li>
                    <li>
                      <Link href="/error-404">404 page</Link>
                    </li>
                  </ul>
                </div>
                <div className="wionfooter-menu">
                  <h4>Follow us</h4>
                  <ul>
                    <li>
                      <a href="https://www.instagram.com/">Instagram</a>
                    </li>
                    <li>
                      <a href="https://x.com/login?">X</a>
                    </li>
                    <li>
                      <a href="https://www.youtube.com/">Youtube</a>
                    </li>
                    <li>
                      <a href="https://www.linkedin.com/">LinkedIn</a>
                    </li>
                    <li>
                      <a href="https://www.facebook.com/">Facebook</a>
                    </li>
                  </ul>
                </div>
              </div>

            </div>
          </div>
        </div>
        <div className="wionfooter-bottom-wrap">
          <div className="wionfooter-logo">
            <Link href="/">
              <img src={MFAB_LOGO_SRC} alt="MFAB Logo" />
            </Link>
          </div>
          <div className="wionfooter-bottom-text">
            <p>© Copyright {new Date().getFullYear()}, All Rights Reserved by MFAB</p>
          </div>
        </div>
      </div>
    </div>
  </footer>
  )
}
