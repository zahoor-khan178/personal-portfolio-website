
import '../Css/budget_tracker.css';

import shopitVideo from '../projects.videos/ShopIT_demo_enhanced.mp4';

const ShopIT = () => {
    return (
        <div className="budget-tracker-app">
            <div className="budget-tracker-app-video-section">

                <video
                    src={shopitVideo}
                    className="budget_video"
                    controls
                    autoPlay
                    muted
                    loop
                />

                <h1 className="budget-tracker-heading">
                    ShopIT: Intelligent E-commerce Platform
                </h1>

                <p className="budget-tracker-description">
                    ShopIT is a full-stack e-commerce platform developed as my
                    final year project for the BS Information Technology degree
                    at the University of Education, Lahore. It is built with the
                    MERN stack (MongoDB, Express.js, React.js, and Node.js) and
                    covers the main parts of an online store, from browsing
                    products to secure online payment.

                    <br /><br />

                    The backend is powered by Node.js and Express.js, exposing
                    RESTful APIs that handle authentication, product management,
                    and payments, with MongoDB storing the application data.
                    React.js powers the frontend, giving users a fast,
                    single-page shopping experience.

                    <br /><br />

                    Security is a key focus. JSON Web Tokens (JWT) are used for
                    authentication, and role-based authorization separates what
                    customers and administrators are allowed to do, protecting
                    sensitive API routes and admin features.

                    <br /><br />

                    ShopIT also includes an adaptive recommendation engine that
                    helps users discover relevant products, along with advanced
                    search, filtering, and pagination to make large product
                    catalogs easy to navigate.

                    <br /><br />

                    Overall, ShopIT demonstrates my ability to design, build,
                    and deploy a complete full-stack application with
                    third-party integrations.
                </p>

                {/* Features */}

                <div className="features-section">

                    <h3 className="features-heading">
                        Features
                    </h3>

                    <div className="feature-item">

                        <h4 className="pages-heading">
                            Shopping Experience
                        </h4>

                        <ul className="pages-list">
                            <li>
                                Advanced product search with filtering options.
                            </li>
                            <li>
                                Pagination for smooth browsing of large product
                                lists.
                            </li>
                            <li>
                                Adaptive recommendation engine that suggests
                                relevant products to users.
                            </li>
                        </ul>

                    </div>

                    <div className="feature-item">

                        <h4 className="pages-heading">
                            Authentication and Security
                        </h4>

                        <ul className="pages-list">
                            <li>
                                JWT-based authentication to manage user
                                sessions securely.
                            </li>
                            <li>
                                Role-based authorization to protect admin-only
                                features and API endpoints.
                            </li>
                        </ul>

                    </div>

                    <div className="feature-item">

                        <h4 className="pages-heading">
                            Payments and Media
                        </h4>

                        <ul className="pages-list">
                            <li>
                                Stripe integration for secure online payments.
                            </li>
                            <li>
                                Cloudinary integration for product image
                                uploads and storage.
                            </li>
                        </ul>

                    </div>

                    <div className="feature-item">

                        <h4 className="pages-heading">
                            Admin Dashboard
                        </h4>

                        <ul className="pages-list">
                            <li>
                                Dedicated dashboard for administrators to
                                manage the store.
                            </li>
                            <li>
                                Product management, including adding and
                                updating products.
                            </li>
                        </ul>

                    </div>

                </div>

                {/* Technologies */}

                <div className="technologes-section">

                    <h3 className="technologies-heading">
                        Technologies Used
                    </h3>

                    <div className="technology-group">

                        <h4 className="front-end-heading">
                            Frontend
                        </h4>

                        <div className="technology-list">
                            <span className="frontend-technologies">
                                React.js
                            </span>

                            <span className="frontend-technologies">
                                HTML
                            </span>

                            <span className="frontend-technologies">
                                CSS
                            </span>
                        </div>

                    </div>

                    <div className="technology-group">

                        <h4 className="front-end-heading">
                            Backend
                        </h4>

                        <div className="technology-list">
                            <span className="frontend-technologies">
                                Node.js
                            </span>

                            <span className="frontend-technologies">
                                Express.js
                            </span>

                            <span className="frontend-technologies">
                                JWT
                            </span>
                        </div>

                    </div>

                    <div className="technology-group">

                        <h4 className="front-end-heading">
                            Database
                        </h4>

                        <div className="technology-list">
                            <span className="frontend-technologies">
                                MongoDB
                            </span>
                        </div>

                    </div>

                    <div className="technology-group">

                        <h4 className="front-end-heading">
                            Integrations
                        </h4>

                        <div className="technology-list">
                            <span className="frontend-technologies">
                                Stripe
                            </span>

                            <span className="frontend-technologies">
                                Cloudinary
                            </span>
                        </div>

                    </div>

                    {/* Project Links */}

                    <div className="project-links">

                        <h4 className="front-end-heading">
                            GitHub Repository
                        </h4>

                        <a
                            href="https://github.com/zahoor-khan178/ITShop"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="github-link"
                        >
                            View Source Code on GitHub ↗
                        </a>

                        <h4 className="front-end-heading">
                            Live Website
                        </h4>

                        <a
                            href="https://shopit-frontend-taupe.vercel.app"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="github-link"
                        >
                            Visit Live Application ↗
                        </a>

                    </div>

                </div>

            </div>
        </div>
    );
};

export default ShopIT;
