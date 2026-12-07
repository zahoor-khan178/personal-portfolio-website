
import '../Css/services.css';

import web_logo from '../thumbnails/web eng.png';
import ui_ux from '../thumbnails/ui-ux.png';
import restful_api from '../thumbnails/restful api logo.png';
import data_design from '../thumbnails/data_design-logo.png';
import security_logo from '../thumbnails/security_logo.png';
import ecommerce_logo from '../thumbnails/ecommerce_logo.png';
import real_time_app from '../thumbnails/real_time_app_logo.png';
import responsive_design from '../thumbnails/responsive_design.png';

const services = [
    {
        image: web_logo,
        title: 'Web Development',
        description:
            'I develop fast, responsive, and user-friendly websites. Experienced in building SPAs and e-commerce applications using HTML, CSS, JavaScript, React.js, Node.js, Express.js, and MongoDB.'
    },
    {
        image: ui_ux,
        title: 'UI/UX Design',
        description:
            'I design modern, user-focused interfaces that balance aesthetics and functionality. My focus is on creating intuitive, visually appealing, and practical digital experiences.'
    },
    {
        image: restful_api,
        title: 'RESTful API & Backend Development',
        description:
            'I build secure and scalable backends using Node.js and Express.js. Experienced in RESTful APIs, authentication, and integrations that ensure seamless communication between applications.'
    },
    {
        image: data_design,
        title: 'Database Design & Management',
        description:
            'I design and manage efficient databases with expertise in MongoDB. Skilled in schema design and query optimization to deliver reliable and scalable data solutions.'
    },
    {
        image: security_logo,
        title: 'Authentication & Authorization',
        description:
            'I implement secure authentication systems using JWT. Experienced in login flows and role-based access control (RBAC) to protect applications and manage user permissions.'
    },
    {
        image: ecommerce_logo,
        title: 'E-commerce & Business Solutions',
        description:
            'I develop e-commerce platforms and custom business applications, combining practical functionality with user-friendly design to improve business operations and customer experiences.'
    },
    {
        image: real_time_app,
        title: 'Real-time Applications',
        description:
            'I build real-time applications using WebSockets, Socket.io, and the MERN stack, enabling instant communication, live updates, and seamless user interactions.'
    },
    {
        image: responsive_design,
        title: 'Responsive Frontend Development',
        description:
            'I create modern, responsive, and interactive user interfaces using React.js, HTML, CSS, and JavaScript, focusing on performance, usability, and consistent design.'
    }
];

const Services = () => {
    return (
        <section className="services-section" id="services">

            <div className="services-header">
                <span className="services-subtitle">WHAT I CAN DO</span>

                <h2 className="section-heading">
                    Services I <span>Offer</span>
                </h2>

                <p className="service-general-description">
                    Comprehensive web development services — from responsive
                    interfaces to secure and scalable backend solutions.
                </p>
            </div>

            <div className="services-container">
                {services.map((service, index) => (
                    <article className="service-card" key={index}>

                        <div className="service-image-wrapper">
                            <img
                                src={service.image}
                                className="service-image"
                                alt={service.title}
                                loading="lazy"
                            />
                        </div>

                        <div className="service-card-content">
                            <span className="service-number">
                                {String(index + 1).padStart(2, '0')}
                            </span>

                            <h3>{service.title}</h3>

                            <p>{service.description}</p>
                        </div>

                    </article>
                ))}
            </div>

        </section>
    );
};

export default Services;
