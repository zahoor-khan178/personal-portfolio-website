
import { useState } from 'react';
import '../Css/nav.css';

const Navbar = () => {

    const [visible, setVisible] = useState(false);

    const toggleNavbar = () => {
        setVisible(prev => !prev);
    };

    const closeNavbar = () => {
        setVisible(false);
    };

    // Scroll to the selected section
    
const scrollToSection = (event, sectionId) => {
  event.preventDefault();

  const section = document.getElementById(sectionId);
  if (!section) return;

  const navbar = document.getElementById('nav-container');
  const navbarHeight = navbar?.getBoundingClientRect().height || 75;
  const gap = 45;

  const sectionTop = section.getBoundingClientRect().top + window.scrollY;

  window.scrollTo({
    top: sectionTop - navbarHeight - gap,
    behavior: 'instant'
  });

  window.history.replaceState(
    null,
    '',
    `${window.location.pathname}${window.location.search}#${sectionId}`
  );

  closeNavbar();
};


    const navLinks = [
        { name: 'About', href: '#image-container' },
        { name: 'Technologies', href: '#technologies' },
        { name: 'Projects', href: '#projects' },
        { name: 'Experience', href: '#experience' },
        { name: 'Skills', href: '#skills' },
        { name: 'Certifications', href: '#certifications' },
        { name: 'Services', href: '#services' },
        { name: 'Contact', href: '#contacts' }
    ];

    return (
        <>
            <nav className="navbar" id="nav-container">

                {/* Logo / Portfolio Name */}

                <div className="navbar-brand">
                    <a
                        href="#image-container"
                        onClick={(e) => scrollToSection(e, 'image-container')}
                    >
                        Zahoor's <span>Portfolio</span>
                    </a>
                </div>

                {/* Hamburger Button */}

                <button
                    className={`hamburger ${visible ? 'active' : ''}`}
                    onClick={toggleNavbar}
                    aria-label={
                        visible
                            ? 'Close navigation menu'
                            : 'Open navigation menu'
                    }
                    aria-expanded={visible}
                    aria-controls="navbar-links"
                >
                    <span></span>
                    <span></span>
                    <span></span>
                </button>

                {/* Navigation Links */}

                <ul
                    id="navbar-links"
                    className={`navbar-links ${visible ? 'show' : ''}`}
                >

                    {navLinks.map((link) => (

                        <li key={link.name}>
                            <a
                                href={link.href}
                                className="nav-link"
                                onClick={(e) =>
                                    scrollToSection(
                                        e,
                                        link.href.substring(1)
                                    )
                                }
                            >
                                {link.name}
                            </a>
                        </li>

                    ))}

                </ul>

            </nav>

            {/* Navbar Spacer */}

            <div className="navbar-spacer"></div>
        </>
    );
};

export default Navbar;
