import React, { useEffect, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import AppLink from '../common/AppLink';

export default function Navbar() {

    const [scrolled, setScrolled] = useState(false);

    useEffect(()=> {
        const onScroll = () => {
            setScrolled(window.scrollY > 100)
        }

        onScroll()
        window.addEventListener('scroll' ,onScroll ,{passive: true})
        return () => window.removeEventListener('scroll' ,onScroll)
    } ,[])

    const { pathname } = useLocation();
    const navigate = useNavigate();
    
    const [MenuOpen, SetMenuOpen] = useState(false)



  return (
    <div className='flex justify-center'>
        <div className={`navbar-box ${scrolled ? 'navbar-box-scrolled': ''}`} id='navbar'>
            <AppLink className='w-[100%]' to={'/'}>
                <div className='flex gap-2 text-nowrap w-[100%]'>
                    <img className='min-w-[40px] min-h-[40px] w-[40px] h-[40px] mt-[-1.5px]' src='../images/Logos/sec-logo.png' alt='لوگوی کپس لاک'></img>
                    <div>
                        <h3 className='mt-[2px]'>کپس لاک</h3>
                        <h3 className='text-gray-500 mt-[-2px] text-[8px] font-[roboto-mono]'>caps-lock©</h3>
                    </div>
                </div>
            </AppLink>

            <ul className='flex gap-5  navbar-options-row mt-2 text-nowrap justify'>
                <AppLink to={'/skills'}><li><p>مهارت ها</p><i className='fa fa-angle-left navbar-option-arrow mt-1.5'></i></li></AppLink>
                <AppLink to={'/portfolios'}><li><p>نمونه کارها</p><i className='fa fa-angle-left navbar-option-arrow mt-1.5'></i></li></AppLink>
                <AppLink to={'/about-me'}><li><p>درباره‌من</p><i className='fa fa-angle-left navbar-option-arrow mt-1.5'></i></li></AppLink>
                <AppLink><li><p>ارتباط</p><i className='fa fa-angle-left navbar-option-arrow mt-1.5'></i></li></AppLink>
            </ul>

            <div className='w-[100%] flex justify-end'>
                <div className='navbar-social-pill'>
                    <a target='_blank' href='https://instagram.com/amirrrew.n'><i className='fa-brands fa-instagram transition-all hover:text-white cursor-pointer tooltip-parent'><p className='tooltip'>اینستاگرام</p></i></a>
                    <a target='_blank' href='https://t.me/Amirrrrew'><i className='fa-brands fa-telegram transition-all hover:text-white cursor-pointer tooltip-parent'><p className='tooltip'>تلگرام</p></i></a>
                    <a target='_blank' href='tel:09115397415'><i className='fa fa-phone transition-all hover:text-white cursor-pointer tooltip-parent'><p className='tooltip'>تماس</p></i></a>
                </div>
            </div>

            <button className={`btn-navbar hidden tooltip-parent ${MenuOpen ? 'btn-navbar--hidden' : ''}`} onClick={() => SetMenuOpen(true)}>
                <i className='fa fa-navicon'></i>
                <p className='tooltip'>منو</p>
            </button>
        </div>
        <div id='side-menu' className={`off-canvas-menu ${MenuOpen ? 'off-canvas-menu--open' : ''}`}>
            <div className='flex justify-end'>
                <i onClick={()=> SetMenuOpen(false)} className='fa fa-close text-2xl cursor-pointer'></i>
            </div>
            <ul className='w-[100%] off-canvas-menu-option'>
                <AppLink to={'/'} onClick={() => SetMenuOpen(false)}><li><p>خانه</p><p className='font-secondary text-[10px] text-neutral-700 mt-2'>01 - HOME</p></li></AppLink>
                <AppLink to={'/skills'} onClick={() => SetMenuOpen(false)}><li><p>مهارت ها</p><p className='font-secondary text-[10px] text-neutral-700 mt-2'>02 - SKILLS</p></li></AppLink>
                <AppLink to={'/portfolios'} onClick={() => SetMenuOpen(false)}><li><p>نمونه کارها</p><p className='font-secondary text-[10px] text-neutral-700 mt-2'>03 - PORTFOLIOS</p></li></AppLink>
                <AppLink to={'/about-me'} onClick={() => SetMenuOpen(false)}><li><p>درباره‌من</p><p className='font-secondary text-[10px] text-neutral-700 mt-2'>04 - ABOUTME</p></li></AppLink>
                <AppLink onClick={() => SetMenuOpen(false)}><li><p>ارتباط</p><p className='font-secondary text-[10px] text-neutral-700 mt-2'>05 - CONTACT</p></li></AppLink>
            </ul>
        </div>
    </div>
  )
}
