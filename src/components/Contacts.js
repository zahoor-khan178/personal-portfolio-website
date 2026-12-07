
import { useRef, useState } from 'react';
import emailjs from '@emailjs/browser';

import '../Css/contacts.css';

import githubLogo from '../icons/github.png';
import linkedinLogo from '../icons/linkedin.png';
import whatsappLogo from '../icons/whatsapp.png';
import mailLogo from '../icons/mail.png';
import phoneLogo from '../icons/phone.png';

const contactDetails = [
    {
        name: 'LinkedIn',
        value: 'linkedin.com/in/zahoor-khan-170363324',
        link: 'https://www.linkedin.com/in/zahoor-khan-170363324/',
        icon: linkedinLogo,
        type: 'link'
    },
    {
        name: 'GitHub',
        value: 'github.com/zahoor-khan178',
        link: 'https://github.com/zahoor-khan178',
        icon: githubLogo,
        type: 'link'
    },
    {
        name: 'WhatsApp',
        value: '03140436120',
        link: 'https://wa.me/923140436120',
        icon: whatsappLogo,
        type: 'link'
    },
    {
        name: 'Phone',
        value: '03415886575',
        link: 'tel:+923415886575',
        icon: phoneLogo,
        type: 'link'
    },
    {
        name: 'Email',
        value: 'zahoorkhan112257@gmail.com',
        link: 'mailto:zahoorkhan112257@gmail.com',
        icon: mailLogo,
        type: 'link'
    }
];

const Contacts = () => {

    const form = useRef(null);

    const [isSending, setIsSending] = useState(false);
    const [status, setStatus] = useState({
        type: '',
        message: ''
    });

    const sendEmail = async (e) => {
        e.preventDefault();

        if (isSending) return;

        setIsSending(true);

        setStatus({
            type: '',
            message: ''
        });

        try {
            await emailjs.sendForm(
                'service_fkv9eoo',
                'template_zabh8hu',
                form.current,
                {
                    publicKey: 'EWVbwGT3M5NQj-umQ'
                }
            );

            setStatus({
                type: 'success',
                message: 'Your message has been sent successfully!'
            });

            form.current.reset();

        } catch (error) {

            console.error('Email sending failed:', error);

            setStatus({
                type: 'error',
                message: 'Failed to send your message. Please try again later.'
            });

        } finally {
            setIsSending(false);
        }
    };

    return (

        <section className="contacts-section" id="contacts">

            {/* Section Heading */}

            <div className="contacts-header">

                <h1 className="contacts-section-heading">
                    Get In Touch
                </h1>

                <p className="contacts-subheading">
                    Have a project in mind or want to discuss an opportunity?
                    Feel free to reach out. I'd love to hear from you.
                </p>

            </div>


            {/* Main Contact Container */}

            <div className="contacts-container">


                {/* Contact Form */}

                <div className="contact-form-card">

                    <h3 className="contact-card-heading">
                        Send Me a Message
                    </h3>

                    <p className="contact-card-description">
                        Fill out the form below and I'll get back to you.
                    </p>


                    <form
                        ref={form}
                        onSubmit={sendEmail}
                        className="email-container"
                    >

                        <div className="form-group">

                            <label htmlFor="contact-name">
                                Your Name <span>*</span>
                            </label>

                            <input
                                type="text"
                                id="contact-name"
                                name="name"
                                placeholder="Enter your name"
                                autoComplete="name"
                                required
                            />

                        </div>


                        <div className="form-group">

                            <label htmlFor="contact-email">
                                Your Email <span>*</span>
                            </label>

                            <input
                                type="email"
                                id="contact-email"
                                name="email"
                                placeholder="Enter your email address"
                                autoComplete="email"
                                required
                            />

                        </div>


                        <div className="form-group">

                            <label htmlFor="contact-message">
                                Your Message <span>*</span>
                            </label>

                            <textarea
                                id="contact-message"
                                name="message"
                                placeholder="Write your message here..."
                                rows="5"
                                required
                            />

                        </div>


                        <button
                            type="submit"
                            className="email-button"
                            disabled={isSending}
                        >

                            {isSending ? 'Sending...' : 'Send Message'}

                            <span aria-hidden="true">
                                →
                            </span>

                        </button>


                        {status.message && (

                            <p
                                className={`form-status ${status.type}`}
                                role="status"
                            >
                                {status.message}
                            </p>

                        )}

                    </form>

                </div>


                {/* Contact Information */}

                <div className="contact-info-card">

                    <h3 className="contact-card-heading">
                        Contact Information
                    </h3>

                    <p className="contact-card-description">
                        You can also connect with me through these platforms.
                    </p>


                    <div className="contact-details-list">

                        {contactDetails.map((contact) => (

                            <a
                                href={contact.link}
                                key={contact.name}
                                className="contact-detail-item"
                                target={contact.type === 'link' &&
                                    !contact.link.startsWith('mailto:') &&
                                    !contact.link.startsWith('tel:')
                                    ? '_blank'
                                    : undefined}
                                rel="noopener noreferrer"
                            >

                                <div className="contact-icon-wrapper">

                                    <img
                                        src={contact.icon}
                                        alt=""
                                    />

                                </div>

                                <div className="contact-detail-text">

                                    <h4>{contact.name}</h4>

                                    <p>{contact.value}</p>

                                </div>

                                <span className="contact-arrow">
                                    ↗
                                </span>

                            </a>

                        ))}

                    </div>


                    <div className="contact-footer">

                        <p>
                            Let's connect and build something great together!
                        </p>

                    </div>

                </div>

            </div>

        </section>
    );
};

export default Contacts;
