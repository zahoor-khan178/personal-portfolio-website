
import '../Css/experience.css';

const experiences = [
    {
        id: 1,
        position: 'Intern Software Developer',
        company: 'Famous Brands (Pvt) Ltd',
        duration: 'Jan 2025 - Present',
        type: 'Internship',
        responsibilities: [
            'Developed and deployed full-stack web applications using Node.js, Express.js, and React.js, with MongoDB for data persistence.',
            'Designed and implemented RESTful APIs to support application functionalities, including user authentication, data retrieval, and CRUD operations.',
            'Contributed to frontend development by building responsive and interactive user interfaces using React.js.',
            'Applied Single Page Application (SPA) development principles by building modular, component-based UIs with efficient client-side routing.',
            'Gained practical experience in MongoDB database management, including schema design.',
            'Implemented JSON Web Tokens (JWT) to secure API endpoints and manage token-based authentication.'
        ]
    },

    // Add new experiences below
    {
        id: 2,
        position: 'Full stack Developer Intern (Remote)',
        company: 'Decode Labs',
        duration: 'June 2026 - August 2026',
        type: 'Internship',
        responsibilities: [
        'Developed responsive and interactive frontend applications using React.js, creating reusable components and implementing user-friendly interfaces.',

        'Designed and implemented RESTful APIs using Node.js and Express.js, handling server-side logic and client requests, and seamless communication between frontend and backend.',

        'Worked with MongoDB for database management, including designing schemas, performing CRUD operations, and efficiently storing and retrieving application data.'
        ]
    }

];

const Experience = () => {
    return (
        <section className="experience-section" id="experience">

            <div className="experience-wrapper">

                <div className="experience-header">
                    <h1 className="experience-heading">
                        Experience
                    </h1>

                    <p className="experience-subheading">
                        My professional journey and practical experience
                    </p>
                </div>

                <div className="experience-list">

                    {experiences.map((experience) => (

                        <div className="experience-card" key={experience.id}>

                            <div className="experience-card-header">

                                <div className="experience-title-group">

                                    <h2 className="experience-position">
                                        {experience.position}
                                    </h2>

                                    <h3 className="experience-company">
                                        {experience.company}
                                    </h3>

                                </div>

                                <span className="experience-type">
                                    {experience.type}
                                </span>

                            </div>

                            <div className="experience-duration">
                                {experience.duration}
                            </div>

                            <ul className="experience-responsibilities">

                                {experience.responsibilities.map(
                                    (responsibility, index) => (
                                        <li key={index}>
                                            {responsibility}
                                        </li>
                                    )
                                )}

                            </ul>

                        </div>

                    ))}

                </div>

            </div>

        </section>
    );
};

export default Experience;
