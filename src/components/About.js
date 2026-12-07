
import '../Css/about.css';

import jsLogo from '../icons/javascript-icon4.png';
import cppLogo from '../icons/c++.svg';
import htmlLogo from '../icons/html.png';
import cssLogo from '../icons/css.png';
import bootstrapLogo from '../icons/bootstrap.png';
import gitLogo from '../icons/git-icon2.png';
import githubLogo from '../icons/github.png';
import sqlLogo from '../icons/sql.png';
import reactLogo from '../icons/react.svg';
import nodeLogo from '../icons/node.js.png';
import expressLogo from '../icons/express.js.png';
import mongodbLogo from '../icons/mongodb.png';
import postmanLogo from '../icons/postman.svg';

const technologyCategories = [
    {
        title: 'Programming Languages',
        technologies: [
            { name: 'JavaScript', logo: jsLogo },
            { name: 'C++', logo: cppLogo }
        ]
    },
    {
        title: 'Frontend Development',
        technologies: [
            { name: 'HTML5', logo: htmlLogo },
            { name: 'CSS3', logo: cssLogo },
            { name: 'Bootstrap', logo: bootstrapLogo },
            { name: 'React.js', logo: reactLogo }
        ]
    },
    {
        title: 'Backend Development',
        technologies: [
            { name: 'Node.js', logo: nodeLogo },
            { name: 'Express.js', logo: expressLogo }
        ]
    },
    {
        title: 'Databases',
        technologies: [
            { name: 'MongoDB', logo: mongodbLogo },
            { name: 'SQL', logo: sqlLogo }
        ]
    },
    {
        title: 'Development Tools',
        technologies: [
            { name: 'Git', logo: gitLogo },
            { name: 'GitHub', logo: githubLogo },
            { name: 'Postman', logo: postmanLogo }
        ]
    }
];

const About = () => {
    return (
        <>
            {/* ABOUT SECTION */}

            <section className="about-section" id="about">

                <div className="about-container">

                    <div className="about-header">
                        <span className="section-subtitle">GET TO KNOW ME</span>
                        <h2 id="about-heading">About Me</h2>
                        <div className="about-divider"></div>
                    </div>

                    <div className="about-content">

                        <p>
                            I'm a passionate <span className="highlight-text">
                                MERN Stack Developer
                            </span> with a strong foundation in building
                            full-stack web applications using MongoDB,
                            Express.js, React, and Node.js. With a keen eye
                            for clean code and intuitive UI/UX, I specialize
                            in creating responsive, high-performance
                            single-page applications (SPAs) that solve
                            real-world problems.
                        </p>

                        <p>
                            From developing RESTful APIs to designing
                            dynamic front-end interfaces, I enjoy turning
                            complex challenges into elegant and scalable
                            applications. I continuously explore modern
                            JavaScript technologies and web development
                            practices to write efficient and maintainable code.
                        </p>

                        <p>
                            Whether collaborating with a team or working
                            independently, I bring a results-driven mindset
                            and a strong willingness to learn and improve.
                            I'm always excited to take on new challenges
                            and build meaningful software solutions.
                        </p>

                    </div>

                </div>

            </section>


            {/* TECHNOLOGIES SECTION */}

            <section className="technologies-section" id="technologies">

                <div className="technologies-container">

                    <div className="technologies-header">

                        <span className="section-subtitle">
                            MY TECHNICAL EXPERTISE
                        </span>

                        <h2>Technologies</h2>

                        <p>
                            Tools and technologies I use to build
                            modern web applications.
                        </p>

                        <div className="about-divider"></div>

                    </div>


                    <div className="technology-grid">

                        {technologyCategories.map((category) => (

                            <div className="technology-card" key={category.title}>

                                <h3>{category.title}</h3>

                                <div className="technology-list">

                                    {category.technologies.map((technology) => (

                                        <div
                                            className="technology-item"
                                            key={technology.name}
                                        >

                                            <div className="technology-logo">
                                                <img
                                                    src={technology.logo}
                                                    alt={technology.name}
                                                    loading="lazy"
                                                />
                                            </div>

                                            <span>{technology.name}</span>

                                        </div>

                                    ))}

                                </div>

                            </div>

                        ))}

                    </div>

                </div>

            </section>

        </>
    );
};

export default About;
