
import '../Css/skills.css';

const skillsData = [
    {
        category: 'Programming Languages',
        skills: [
            {
                name: 'C++',
                description: 'Strong foundation in C++ with knowledge of object-oriented programming, data structures, and algorithms. Experienced in using STL, writing efficient code, and applying logical problem-solving techniques.'
            },
            {
                name: 'JavaScript',
                description: 'Proficient in JavaScript, including ES6+ features, DOM manipulation, event handling, promises, async/await, and asynchronous programming. Experienced in developing dynamic and interactive web applications.'
            }
        ]
    },
    {
        category: 'Frontend Technologies',
        skills: [
            {
                name: 'HTML',
                description: 'Experienced in creating semantic, structured, and accessible web pages using HTML5. Familiar with forms, multimedia elements, semantic tags, and SEO-friendly markup.'
            },
            {
                name: 'CSS',
                description: 'Skilled in designing responsive and visually appealing interfaces using CSS3. Experienced with Flexbox, Grid, animations, transitions, media queries, and reusable styling.'
            },
            {
                name: 'Bootstrap',
                description: 'Experienced in developing responsive, mobile-first interfaces using Bootstrap. Familiar with its grid system, utility classes, components, and customization.'
            },
            {
                name: 'React.js',
                description: 'Skilled in building dynamic and reusable user interfaces using React.js. Experienced with functional components, hooks, props, state management, React Router, and API integration.'
            }
        ]
    },
    {
        category: 'Backend Technologies',
        skills: [
            {
                name: 'Node.js',
                description: 'Experienced in developing server-side applications using Node.js. Familiar with asynchronous programming, RESTful API development, authentication, middleware, and database integration.'
            },
            {
                name: 'Express.js',
                description: 'Skilled in building backend applications and RESTful APIs using Express.js. Experienced with routing, middleware, request handling, authentication, error handling, and CRUD operations.'
            }
        ]
    },
    {
        category: 'Databases',
        skills: [
            {
                name: 'MongoDB',
                description: 'Experienced in working with MongoDB, including NoSQL database management, schema design, CRUD operations, Mongoose, and integrating databases with Node.js and Express.js applications.'
            },
            {
                name: 'SQL',
                description: 'Knowledge of relational databases and SQL queries, including joins, subqueries, aggregate functions, normalization, and database management using Microsoft SQL Server.'
            },
            {
                name: 'RDBMS',
                description: 'Understanding of relational database concepts, including database normalization, relationships, primary and foreign keys, constraints, transactions, and data integrity.'
            }
        ]
    },
    {
        category: 'Development Tools',
        skills: [
            {
                name: 'Git',
                description: 'Experienced in version control using Git, including repository management, branching, merging, commits, and resolving merge conflicts.'
            },
            {
                name: 'GitHub',
                description: 'Experienced in hosting and managing code repositories on GitHub. Familiar with repository management, commits, pull requests, and collaborative development workflows.'
            },
            {
                name: 'Postman',
                description: 'Experienced in testing and debugging RESTful APIs using Postman. Familiar with sending HTTP requests, handling responses, testing API endpoints, and validating backend functionality.'
            }
        ]
    },
    {
        category: 'Methodologies & Design Patterns',
        skills: [
            {
                name: 'Agile Methodology',
                description: 'Understanding of Agile development principles, iterative development, sprint planning, collaboration, and delivering software through continuous improvements.'
            },
            {
                name: 'MVC Pattern',
                description: 'Understanding of Model-View-Controller architecture and separation of application concerns to build structured, maintainable, and reusable applications.'
            }
        ]
    },
    {
        category: 'Programming Concepts',
        skills: [
            {
                name: 'Object-Oriented Programming',
                description: 'Strong understanding of OOP principles, including encapsulation, inheritance, polymorphism, and abstraction. Experienced in applying these concepts to create modular and maintainable software.'
            },
            {
                name: 'Data Structures & Algorithms',
                description: 'Knowledge of arrays, linked lists, stacks, queues, trees, graphs, and hashing. Experienced in problem-solving using recursion, searching, sorting, and algorithmic optimization.'
            }
        ]
    }
];

const Skills = () => {
    return (
        <section className="skills-section" id="skills">

            <div className="skills-header">
                <h1 className="skills-heading">Skills</h1>

                <p className="skills-subheading">
                    Technologies, tools, and programming concepts
                    I use to build modern web applications.
                </p>
            </div>

            <div className="skills-container">

                {skillsData.map((category, index) => (
                    <article
                        className="technology-card"
                        key={category.category}
                    >

                        <div className="technology-card-header">
                            <span className="category-number">
                                {String(index + 1).padStart(2, '0')}
                            </span>

                            <h3 className="technology-heading">
                                {category.category}
                            </h3>
                        </div>

                        <div className="skills-list">

                            {category.skills.map((skill) => (
                                <div
                                    className="skill-item"
                                    key={skill.name}
                                >

                                    <h4 className="skill-name">
                                        {skill.name}
                                    </h4>

                                    <p className="skill-description">
                                        {skill.description}
                                    </p>

                                </div>
                            ))}

                        </div>

                    </article>
                ))}

            </div>

        </section>
    );
};

export default Skills;
