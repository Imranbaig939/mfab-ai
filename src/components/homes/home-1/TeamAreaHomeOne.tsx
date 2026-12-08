
import team_data from '@/data/team-data';
import Image from 'next/image';
import Link from 'next/link';
import React from 'react';

const TeamAreaHomeOne = () => {
  return (
    <div className="wiondefault-bg margin-30">
      <div className="wionsection-padding2">
        <div className="container">
          <div className="wionsection-title center">
            <div className="wionsub-title aos-init" data-aos-delay="400" data-aos="fade-up">
              <p>Engineering, design, and delivery</p>
            </div>
            <h2 className="aos-init" data-aos-delay="500" data-aos="fade-up">Our team</h2>
          </div>
          <div className="row">
            {team_data.slice(0, 4).map((item, i) => (
              <div key={i} className="col-xxl-3 col-lg-6 col-md-6 col-sm-6">
                <Link href="/single-team">
                  <div className="wionteam-wrap aos-init" data-aos-delay={item.dataAosDelay} data-aos="fade-up">
                    <div className="wionteam-thumb">
                      <Image src={item.img} alt={item.name} />
                    </div>
                    <div className="wionteam-content">
                      <h4>{item.name}</h4>
                      <p>{item.role}</p>
                    </div>
                  </div>
                </Link>
              </div>
            ))} 
          </div>
        </div>
      </div>
    </div>
  );
};

export default TeamAreaHomeOne;