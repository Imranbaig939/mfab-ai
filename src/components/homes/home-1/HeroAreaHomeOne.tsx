
import Count from '@/common/count';
import Link from 'next/link';
import Image from 'next/image';
import React from 'react';

interface CounterItem {
  value: number;
  suffix?: string;
  label: string;
}

const counter_data: CounterItem[] = [
  {
    value: 50,
    suffix: "+",
    label: "Years of experience",
  },
  {
    value: 20,
    label: "Satisfied clients",
  },
  {
    value: 2,
    label: "Project completed",
  },
  {
    value: 2,
    suffix: "/2",
    label: "Total success rate",
  },
];




const HeroAreaHomeOne = () => {
  return (
    <>
      <section className="wionhero-section wiondefault-bg">
        <div className="container">
          <div className="wionhero-content">
            <div className="wionsub-title aos-init" data-aos-delay="100" data-aos="fade-up">
              <p>Dynamic & innovative creative agency</p>
            </div>
            <h1 className="aos-init" data-aos-delay="200" data-aos="fade-up">
              We don’t just create<br />brand—we convert
            </h1>
          </div>
          <div className="wionhero-thumb">
            <div className="wionhero-thumb-item item3 aos-init" data-aos-delay="500" data-aos="fade-up">
              <div className="hero-thumb1">
                <Image src="/assets/images/hero/thumb1.png" alt="hero thumb" width={720} height={900} sizes="(max-width: 768px) 40vw, 280px" quality={75} />
              </div>
            </div>
            <div className="wionhero-thumb-item aos-init" data-aos-delay="600" data-aos="fade-up">
              <div className="hero-thumb">
                <Image src="/assets/images/hero/thumb2.png" alt="hero thumb" width={900} height={1100} sizes="(max-width: 768px) 55vw, 420px" quality={75} priority />
              </div>
            </div>
            <div className="wionhero-thumb-item item2 aos-init" data-aos-delay="700" data-aos="fade-up">
              <div className="hero-thumb3">
                <Image src="/assets/images/hero/thumb3.png" alt="hero thumb" width={720} height={900} sizes="(max-width: 768px) 40vw, 280px" quality={75} />
              </div>
            </div>
          </div>
          <div className="wionabout-content">
            <div className="row">
              <div className="col-xl-5 col-lg-4">
                <div className="wionsub-title aos-init" data-aos-delay="500" data-aos="fade-up">
                  <p>Who We Are</p>
                </div>
              </div>
              <div className="col-xl-7 col-lg-8">
                <div className="wionabout-content-data pl-30">
                  <h3>We're a team of creators and builders crafting memorable brands and digital experiences. Whether starting fresh or scaling up, we transform your vision into bold creativity.</h3>
                  <div className="mt-50">
                    <Link className="wiondefault-btn aos-init" data-aos-delay="500" data-aos="fade-up" href="/about-01">Learn more about us
                      <span className="wionbutton-icon">
                        <img className="arry1" src="/assets/images/svg/arrow-right.png" alt="" />
                        <img className="arry2" src="/assets/images/svg/arrow-right.png" alt="" />
                      </span>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="wioncounter-wraper">


            {counter_data.map((item, i) =>(
              <div key={i} className="wioncounter-box">
              <h2 className="wioncounter-item d-inline-flex align-items-center">
                <span className="odometer d-inline-block" data-odometer-final="12">
                <Count number={item.value} text={item.suffix} />
                </span> 
              </h2>
              <div className="wioncounter-data">
                <p>{item.label}</p>
              </div>
            </div>
            ))} 

          </div>
        </div>
      </section>
    </>
  );
};

export default HeroAreaHomeOne;