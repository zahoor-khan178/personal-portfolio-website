
import '../Css/budget_tracker.css';

import budgetVideo from '../projects.videos/budget.mp4';

const Budget_tracker_app = () => {
    return (
        <div className="budget-tracker-app">
            <div className="budget-tracker-app-video-section">

                <video
                    src={budgetVideo}
                    className="budget_video"
                    controls
                    autoPlay
                    muted
                    loop
                />

                <h1 className="budget-tracker-heading">
                    Budget Tracker Application
                </h1>

                <p className="budget-tracker-description">
                    This is a full-stack Budget Tracker application developed
                    using the MERN stack (MongoDB, Express.js, React.js, and
                    Node.js).

                    It enables users to efficiently manage their personal
                    finances by allowing them to add, view, and categorize both
                    income and expense entries. The intuitive user interface
                    provides a clear and organized overview of financial
                    activity, helping users better understand their spending
                    patterns and make informed financial decisions.

                    <br /><br />

                    The backend is powered by Node.js and Express.js, handling
                    RESTful APIs and ensuring smooth communication with the
                    MongoDB database, where user and transaction data is stored.
                    On the frontend, React.js provides a dynamic and responsive
                    interface, offering real-time updates and an enhanced user
                    experience.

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

                    <br /><br />

                    Overall, this Budget Tracker is a practical and
                    user-friendly solution for managing personal finances.
                </p>

                {/* Features */}

                <div className="features-section">

                    <h3 className="features-heading">
                        Features
                    </h3>

                    <div className="feature-item">

                        <h4 className="pages-heading">
                            Home Page
                        </h4>

                        <ul className="pages-list">
                            <li>
                                Displays total income, total expenses, and
                                the current balance.
                            </li>
                            <li>
                                Visualizes financial details using a bar graph
                                for easy understanding.
                            </li>
                        </ul>

                    </div>

                    <div className="feature-item">

                        <h4 className="pages-heading">
                            Add Transaction Page
                        </h4>

                        <ul className="pages-list">
                            <li>
                                Provides a user-friendly form to add new
                                transactions.
                            </li>
                            <li>
                                Includes input fields for transaction title,
                                amount, category, and transaction type
                                (income or expense).
                            </li>
                        </ul>

                    </div>

                    <div className="feature-item">

                        <h4 className="pages-heading">
                            View Transactions Page
                        </h4>

                        <ul className="pages-list">
                            <li>
                                Displays a detailed list of all recorded
                                transactions.
                            </li>
                            <li>
                                Each record shows the title, amount, category,
                                type, and date of the transaction.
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

                            <span className="frontend-technologies">
                                Chart.js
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
                            href="https://github.com/zahoor-khan178/Budget-Tracker-Application"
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
                            href="https://budget-tracker-application-bb2h.vercel.app"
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

export default Budget_tracker_app;
