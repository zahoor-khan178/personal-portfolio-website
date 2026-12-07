
import '../Css/budget_tracker.css';

import ecommerceVideo from '../projects.videos/ecommerceapp.mp4';

const Ecommerceapp = () => {
    return (
        <div className="budget-tracker-app">
            <div className="budget-tracker-app-video-section">

                <video
                    src={ecommerceVideo}
                    className="budget_video"
                    controls
                    autoPlay
                    muted
                    loop
                />

                <h1 className="budget-tracker-heading">
                    Ecommerce Website
                </h1>

                <p className="budget-tracker-description">
                    This E-Commerce application is a full-stack project built
                    using the MERN stack (MongoDB, Express.js, React.js, and
                    Node.js).

                    It offers a streamlined and secure platform for managing
                    products within an online store environment, designed to
                    support both functionality and user experience.

                    <br /><br />

                    The backend is powered by Node.js and Express.js, which
                    handle the server-side logic and API development. The
                    MongoDB database stores product information, user data,
                    and transaction history in a scalable, document-based
                    structure. React.js is used on the frontend to deliver a
                    fast, responsive, and interactive user interface.

                    <br /><br />

                    Security is a key focus in this project. JSON Web Tokens
                    (JWT) are used for user authentication and authorization,
                    ensuring that sensitive user data is protected and access
                    to the application is properly controlled.

                    <br /><br />

                    The application is fully responsive, meaning it adapts
                    seamlessly to different screen sizes and devices, from
                    desktops to smartphones. Custom CSS and media queries
                    enhance both usability and visual appeal across all
                    platforms.
                </p>

                {/* Features */}

                <div className="features-section">

                    <h3 className="features-heading">
                        Features
                    </h3>

                    <div className="feature-item">

                        <h4 className="pages-heading">
                            Add Product
                        </h4>

                        <ul className="pages-list">
                            <li>
                                Provides a user-friendly interface for adding
                                new products to the store.
                            </li>
                            <li>
                                Administrators can enter product details such
                                as name, price, category, and company.
                            </li>
                        </ul>

                    </div>

                    <div className="feature-item">

                        <h4 className="pages-heading">
                            Update Product
                        </h4>

                        <ul className="pages-list">
                            <li>
                                Allows administrators to edit existing product
                                information.
                            </li>
                            <li>
                                Ensures that product details remain up to date.
                            </li>
                        </ul>

                    </div>

                    <div className="feature-item">

                        <h4 className="pages-heading">
                            Product List
                        </h4>

                        <ul className="pages-list">
                            <li>
                                Displays all available products in a table.
                            </li>
                            <li>
                                Allows users to view product details and search
                                for specific products.
                            </li>
                        </ul>

                    </div>

                    <div className="feature-item">

                        <h4 className="pages-heading">
                            Home Page
                        </h4>

                        <ul className="pages-list">
                            <li>
                                The landing page showcases featured products
                                and provides navigation to other sections of
                                the application.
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

                    {/* Project Links */}

                    <div className="project-links">

                        <h4 className="front-end-heading">
                            GitHub Repository
                        </h4>

                        <a
                            href="https://github.com/zahoor-khan178/E-commerce-dashboard"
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
                            href="https://e-commerce-dashboard-cen9.vercel.app"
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

export default Ecommerceapp;
