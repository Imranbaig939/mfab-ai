"use client"
import menu_data from '@/data/menu-data';
import { ARROW_RIGHT_SRC, MFAB_LOGO_SRC } from '@/lib/brand';
import Link from 'next/link'
import React, { useState } from 'react'

interface OffCanvasProps {
  menuOpen: boolean;
  // setMenuOpen: React.Dispatch<React.SetStateAction<boolean>>;
  setMenuOpen: (value: boolean) => void;
}


export default function OffCanvas({ menuOpen, setMenuOpen }: OffCanvasProps) {

  const [navTitle, setNavTitle] = useState("");
  //openMobileMenu
  const openMobileMenu = (menu: string) => {
    if (navTitle === menu) {
      setNavTitle("");
    } else {
      setNavTitle(menu);
    }
  };

  const [navTitle2, setNavTitle2] = useState("");
  //openMobileMenu
  const openMobileMenu2 = (menu: string) => {
    if (navTitle2 === menu) {
      setNavTitle2("");
    } else {
      setNavTitle2(menu);
    }
  };

  const handleWrapperClick = (e: React.MouseEvent<HTMLDivElement>) => {
    // Close only if clicked directly on wrapper (not inside content)
    if (e.target === e.currentTarget) {
      setMenuOpen(false);
    }
  };

  return (

    <div className={`wionmenu-wrapper ${menuOpen ? 'wionbody-visible' : ''}`} onClick={handleWrapperClick}>
      <div className="wionmenu-area text-center">
        <div className="wionmenu-mobile-top">
          <div className="mobile-logo">
            <Link href="/">
              <img src={MFAB_LOGO_SRC} alt="MFAB Logo" />
            </Link>
          </div>
          <button
            type="button"
            className="wionmenu-toggle mobile"
            onClick={() => setMenuOpen(false)}
            aria-label="Close menu"
            data-testid="mobile-menu-close"
          >
            <i className="ri-close-line"></i>
          </button>
        </div>
        <div className="wionmobile-menu">
          <ul>
            {menu_data.map((item, i) => (
              <li key={i} className={`menu-item-has-children wionitem-has-children ${navTitle === item.title ? "wionactive" : ""}`}>
                <Link href={item.link}>
                  {item.title}
                  {item.has_dropdown && <span onClick={() => openMobileMenu(item.title)} className="wionmean-expand"></span>}
                </Link>
                {item?.has_dropdown &&
                  <ul className={`sub-menu wionsubmenu ${navTitle === item?.title ? "wionopen" : ""}`} style={{ display: navTitle === item.title ? "block" : "none", }}>
                    {item.has_dropdown && item.sub_menus && item.sub_menus.map((sub_item, index) => (
                      <li className={`${sub_item?.has_sub_dropdown ? 'menu-item-has-children wionitem-has-children' : ''} ${navTitle2 === sub_item.title ? "wionactive" : ""}`} key={index}>
                        <Link href={sub_item.link}>
                          {sub_item.title}
                          {sub_item.has_sub_dropdown && <><span className="wionmean-expand" onClick={() => openMobileMenu2(sub_item.title)}></span><span onClick={() => openMobileMenu2(sub_item.title)} className="wionmean-expand"></span></>}
                        </Link>
                        {sub_item?.has_sub_dropdown &&
                          <ul className={`sub-menu wionsubmenu ${navTitle2 === sub_item?.title ? "wionopen" : ""}`} style={{ display: navTitle2 === sub_item?.title ? "block" : "none", }}>
                            {sub_item.has_sub_dropdown && sub_item.sub_menus && sub_item.sub_menus.map((sub_inner_item, sub_index) => (
                              <li key={sub_index}><Link href={sub_inner_item.link}>{sub_inner_item.title}</Link></li>
                            ))}
                          </ul>
                        }
                      </li>
                    ))}
                  </ul>
                }
              </li>
            ))}
          </ul>
        </div>
        <div className="wionmobile-menu-btn">
          <Link className="wiondefault-btn wionheader-btn btn2" href="/contact-us1">Contact us
            <span className="wionbutton-icon">
              <img className="arry1" src={ARROW_RIGHT_SRC} alt="" />
              <img className="arry2" src={ARROW_RIGHT_SRC} alt="" />
            </span>
          </Link>
        </div>
      </div>
    </div>

  )
}
