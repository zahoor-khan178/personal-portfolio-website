
import '../Css/budget_tracker.css';

import CrudAppVideo from '../projects.videos/Crud application.mp4';

const Crudapplication = () => {
    return (
        <div className="budget-tracker-app">
            <div className="budget-tracker-app-video-section">

                <video
                    src={CrudAppVideo}
                    className="budget_video"
                    controls
                    autoPlay
                    muted
                    loop
                />

                <h1 className="budget-tracker-heading">
                    CRUD Application
                </h1>

                <p className="budget-tracker-description">
                    This is a full-stack CRUD (Create, Read, Update, Delete)
                    application developed using the MERN stack, which combines
                    modern JavaScript technologies to build fast, responsive,
                    and scalable web applications.

                    <br /><br />

                    This application allows users to manage their registration
                    details effectively. The project features two main pages:
                    one for inserting and updating user information (name, email,
                    and password), and another for viewing and deleting existing
                    records in a tabular format.

                    <br /><br />

                    <strong>Responsive & User-Friendly:</strong>

                    <br />

                    The application is designed with responsiveness in mind,
                    ensuring a seamless user experience across different devices
                    and screen sizes. Its clean UI and intuitive navigation make
                    it easy for users to interact with the system.

                    <br /><br />

                    Whether you are learning full-stack development or building
                    a foundation for a more complex application, this CRUD
                    project serves as a solid example of integrating frontend
                    and backend technologies using modern development practices.
                </p>

                {/* Features */}

                <div className="features-section">

                    <h3 className="features-heading">
                        Features
                    </h3>

                    <div className="feature-item">

                        <h4 className="pages-heading">
                            Registration and Update Page
                        </h4>

                        <ul className="pages-list">
                            <li>
                                Users can enter their name, email, and password
                                to register or update existing records.
                            </li>
                        </ul>

                    </div>

                    <div className="feature-item">

                        <h4 className="pages-heading">
                            View and Delete Page
                        </h4>

                        <ul className="pages-list">
                            <li>
                                Users can view all their records in a table.
                            </li>
                            <li>
                                Users can delete records with a single action.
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
                                JavaScript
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

                    {/* GitHub */}

                    <div className="project-links">

                        <h4 className="front-end-heading">
                            GitHub Repository
                        </h4>

                        <a
                            href="https://github.com/zahoor-khan178/crud-application"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="github-link"
                        >
                            View Source Code on GitHub ↗
                        </a>

                    </div>

                </div>

            </div>
        </div>
    );
};

export default Crudapplication;
