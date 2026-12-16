
import { Link } from 'react-router-dom';
import '../Css/projects.css';

// Project thumbnails
import budgetTrackerApp from '../thumbnails/Budget_Tracker_thumbnail.png';
import ecommerceApp from '../thumbnails/Ecommerce_Dashboard_thumbnail.png';
import textUtils from '../thumbnails/TextUtils_thumbnail.png';
import crudApp from '../thumbnails/CRUD_App_thumbnail.png';
import ShopIT from '../thumbnails/ShopIT_thumbnail.png';

// Technology icons
import reactLogo from '../icons/react.svg';
import nodeLogo from '../icons/node.js.png';
import expressLogo from '../icons/express.js.png';
import mongodbLogo from '../icons/mongodb.png';

// Reusable technology list
const mernStack = [
    { name: 'MongoDB', icon: mongodbLogo },
    { name: 'Express.js', icon: expressLogo },
    { name: 'React.js', icon: reactLogo },
    { name: 'Node.js', icon: nodeLogo }
];

// Project data
const projects = [
        {
        id: 1,
        title: 'ShopIT: E-commerce Platform',
        image: ShopIT,
        alt: 'ShopIT e-commerce platform interface',
        description:
            'A full-stack MERN e-commerce platform and my final year project, with product management, advanced search, filtering, pagination, and an adaptive recommendation feature. Includes JWT authentication with role-based authorization, Stripe payment integration, Cloudinary image uploads, and an admin dashboard for managing the store.',
        technologies: mernStack,
        route: '/ShopIT'
    },
    {
        id: 2,
        title: 'Budget Tracker App',
        image: budgetTrackerApp,
        alt: 'Budget Tracker application dashboard',
        description:
            'A full-stack budget management application that enables users to track income and expenses, monitor their financial activities, and manage their budgets. Implemented JWT-based authentication and authorization to provide secure access to user accounts and financial data.',
        technologies: mernStack,
        route: '/budget'
    },
    {
        id: 3,
        title: 'E-commerce Website',
        image: ecommerceApp,
        alt: 'E-commerce website interface',
        description:
            'A full-stack e-commerce application that provides an online shopping platform with product management and essential store functionalities. Developed RESTful APIs and integrated JWT-based authentication to secure application resources and user access.',
        technologies: mernStack,
        route: '/ecommerce'
    },
    {
        id: 4,
        title: 'TextUtils',
        image: textUtils,
        alt: 'TextUtils application interface',
        description:
            'A React-based text utility application designed to help users manipulate and analyze text efficiently. It provides useful text-processing functionalities through an interactive interface, allowing users to perform common text operations quickly.',
        technologies: [
            { name: 'React.js', icon: reactLogo }
        ],
        route: '/textutils'
    },
    {
        id: 5,
        title: 'CRUD Application',
        image: crudApp,
        alt: 'CRUD application interface',
        description:
            'A full-stack CRUD application that allows users to manage registration records efficiently. Implemented backend operations for creating, retrieving, updating, and deleting records, with MongoDB used for persistent data storage.',
        technologies: mernStack,
        route: '/crud'
    }
];

const Projects = () => {
    return (
        <section className="projects-section" id="projects">

            {/* Section Heading */}
            <div className="projects-header">
                <h1 className="projects-section-heading">
                    My Projects
                </h1>

                <p className="project-section-descript">
                    A collection of my web development projects
                    showcasing my experience in building responsive
                    user interfaces, RESTful APIs, full-stack
                    applications, and database-driven solutions.
                </p>
            </div>

            {/* Projects Grid */}
            <div className="projects-container">

                {projects.map((project) => (

                    <article className="project" key={project.id}>

                        {/* Project Image */}
                        <div className="project-image-wrapper">
                            <img
                                src={project.image}
                                alt={project.alt}
                                className="project-image"
                                loading="lazy"
                            />
                        </div>

                        {/* Project Details */}
                        <div className="project-detail">

                            <h3 className="project-heading">
                                {project.title}
                            </h3>

                            <p className="project-description">
                                {project.description}
                            </p>

                            {/* Technologies */}
                            <div className="project-technologies">

                                <span className="technology-label">
                                    Technologies Used
                                </span>

                                <div className="project-icons">

                                    {project.technologies.map((tech) => (
                                        <div
                                            className="project-tech-item"
                                            key={tech.name}
                                            title={tech.name}
                                        >
                                            <img
                                                src={tech.icon}
                                                alt={tech.name}
                                            />
                                            <span>{tech.name}</span>
                                        </div>
                                    ))}

                                </div>
                            </div>

                            {/* View Details */}
                            <Link
                                to={project.route}
                                className="project-button"
                            >
                                View Details
                                <span aria-hidden="true"> ↗</span>
                            </Link>

                        </div>

                    </article>

                ))}

            </div>

        </section>
    );
};

export default Projects;
