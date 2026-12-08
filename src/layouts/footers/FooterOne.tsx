"use client"
import Link from 'next/link';
import React from 'react';
import dynamic from 'next/dynamic';
import { MFAB_LOGO_SRC } from '@/lib/brand';

const Slider = dynamic(() => import('react-slick'), { ssr: true });


const setting1 = {
  slidesToShow: 1,
  slidesToScroll: 1,
  autoplay: true,
  autoplaySpeed: 0,
  speed: 13000,
  arrows: false,
  pauseOnHover: false,
  cssEase: "linear",
  responsive: [{
    breakpoint: 1024,
    settings: {
      speed: 8000 
    }
  }, {
    breakpoint: 600,
    settings: {
      speed: 5000 
    }
  }]
}


const setting2 = {
  slidesToShow: 1,
  slidesToScroll: 1,
  autoplay: true,
  autoplaySpeed: 0,
  speed: 13000,
  rtl: true,
  arrows: false,
  pauseOnHover: false,
  cssEase: "linear",
  responsive: [{
    breakpoint: 1024,
    settings: {
      speed: 8000 
    }
  }, {
    breakpoint: 600,
    settings: {
      speed: 5000 
    }
  }]
}

const FooterOne = () => {
  return (
    <footer className="wionfooter-section">
      <div className="wiondefault-bg wioncta-section bg-heading overflow-hidden">
        <div className="fixed-height">
          <Slider {...setting1} className="wioncta-slider-init">
            <div className="wioncta-slider-content">
              <h2>Let's collaborate to something amazing</h2>
              <div className="wioncta-victor-icon">
                <img src="/assets/images/cta/icon1.svg" alt="Icon" />
              </div>
            </div>
            <div className="wioncta-slider-content">
              <h2>Let's collaborate to something amazing</h2>
              <div className="wioncta-victor-icon">
                <img src="/assets/images/cta/icon1.svg" alt="Icon" />
              </div>
            </div>
            <div className="wioncta-slider-content">
              <h2>Let's collaborate to something amazing</h2>
              <div className="wioncta-victor-icon">
                <img src="/assets/images/cta/icon1.svg" alt="Icon" />
              </div>
            </div>
            <div className="wioncta-slider-content">
              <h2>Let's collaborate to something amazing</h2>
              <div className="wioncta-victor-icon">
                <img src="/assets/images/cta/icon1.svg" alt="Icon" />
              </div>
            </div>
            <div className="wioncta-slider-content">
              <h2>Let's collaborate to something amazing</h2>
              <div className="wioncta-victor-icon">
                <img src="/assets/images/cta/icon1.svg" alt="Icon" />
              </div>
            </div>
            <div className="wioncta-slider-content">
              <h2>Let's collaborate to something amazing</h2>
              <div className="wioncta-victor-icon">
                <img src="/assets/images/cta/icon1.svg" alt="Icon" />
              </div>
            </div>
            <div className="wioncta-slider-content">
              <h2>Let's collaborate to something amazing</h2>
              <div className="wioncta-victor-icon">
                <img src="/assets/images/cta/icon1.svg" alt="Icon" />
              </div>
            </div>
          </Slider>
        </div>
        <div className="fixed-height" dir="rtl">
          <Slider {...setting2} className="wioncta-slider-init">
            <div className="wioncta-slider-content">
              <h2>Let's collaborate to something amazing</h2>
              <div className="wioncta-victor-icon">
                <img src="/assets/images/cta/icon1.svg" alt="Icon" />
              </div>
            </div>
            <div className="wioncta-slider-content">
              <h2>Let's collaborate to something amazing</h2>
              <div className="wioncta-victor-icon">
                <img src="/assets/images/cta/icon1.svg" alt="Icon" />
              </div>
            </div>
            <div className="wioncta-slider-content">
              <h2>Let's collaborate to something amazing</h2>
              <div className="wioncta-victor-icon">
                <img src="/assets/images/cta/icon1.svg" alt="Icon" />
              </div>
            </div>
            <div className="wioncta-slider-content">
              <h2>Let's collaborate to something amazing</h2>
              <div className="wioncta-victor-icon">
                <img src="/assets/images/cta/icon1.svg" alt="Icon" />
              </div>
            </div>
            <div className="wioncta-slider-content">
              <h2>Let's collaborate to something amazing</h2>
              <div className="wioncta-victor-icon">
                <img src="/assets/images/cta/icon1.svg" alt="Icon" />
              </div>
            </div>
            <div className="wioncta-slider-content">
              <h2>Let's collaborate to something amazing</h2>
              <div className="wioncta-victor-icon">
                <img src="/assets/images/cta/icon1.svg" alt="Icon" />
              </div>
            </div>
            <div className="wioncta-slider-content">
              <h2>Let's collaborate to something amazing</h2>
              <div className="wioncta-victor-icon">
                <img src="/assets/images/cta/icon1.svg" alt="Icon" />
              </div>
            </div>
          </Slider>
        </div>
        <div className="wioncta-btn mt-80">
          <Link className="wiondefault-btn white-outline aos-init" data-aos-delay="500" data-aos="fade-up" href="/contact-us1">Schedule a call
            <span className="wionbutton-icon">
              <img className="arry1" src="/assets/images/svg/arrow-white.svg" alt="" />
              <img className="arry2" src="/assets/images/svg/arrow-white.svg" alt="" />
            </span>
          </Link>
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
  );
};

export default FooterOne;