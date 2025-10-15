import { useState } from 'react';
import './Header.css'

export default function Header(){
    const [open, setOpen] = useState(false);
    return (
        <header className='header'>
            <h3 className='property'>PROPERTY BUISNES 2026</h3>
            <div className='fra-choose'>
                <h3 className='frachoose'>FRACHOOSE</h3>
            </div>
            <nav className='navigation'>
                <h3 className='nav'>ABOUT</h3>
                <h3 className='nav'>PORTFOLIO</h3>
                <h3 className='nav'>SERVICE</h3>
            </nav>

            {/* Гамбургер для мобильного */}
            <div className='burger' onClick={() => setOpen(!open)}>
                <span></span>
                <span></span>
                <span></span>
            </div>

            {/* Меню, которое открывается на мобильном */}
            {open && (
                <div className='mobile-menu'>
                <h3>FRACHOOSE</h3>
                <h3>ABOUT</h3>
                <h3>PORTFOLIO</h3>
                <h3>SERVICE</h3>
                </div>
            )}
        </header>
    )
}