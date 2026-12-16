
import img from './profile-image.jpeg';
import '../Css/image.css';

const Image = () => {

const handleDownload = () => {
    const link = document.createElement('a');

    link.href = `${process.env.PUBLIC_URL}/Zahoor_Khan_CV.pdf`;
    link.setAttribute('download', 'Zahoor_Khan_CV.pdf');

    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
};

    return (
        <section className="hero-section">

            <div id="image-container">

                {/* Profile Image */}

                <div className="profile-image-wrapper">
                    <img
                        src={img}
                        alt="Zahoor Khan"
                        id="photo"
                    />
                </div>

                {/* Profile Information */}

                <div id="image-heading-description">

                    <p id="image-greeting">
                        Hello, I'm
                    </p>

                    <h1 id="image-heading">
                        Zahoor Khan
                    </h1>

                    <h2 id="soft-engineer-span">
                        Software Engineer
                    </h2>

                    <div className="hero-divider"></div>

                    <p id="image-description">
                        Dynamic <span className="mern-span mern">MERN Stack</span> Developer
                        crafting scalable, responsive, and single-page web applications
                        using modern technologies including
                        <span className="mern-span"> JavaScript</span>,
                        <span className="mern-span"> MongoDB</span>,
                        <span className="mern-span"> Express.js</span>,
                        <span className="mern-span"> React.js</span>, and
                        <span className="mern-span"> Node.js</span>.
                    </p>

                    {/* Action Buttons */}

                    <div className="download-cv-container">

                        <button
                            className="download-cv cv-primary"
                            onClick={handleDownload}
                        >
                            <span>↓</span> Download CV
                        </button>

                        <a
                            className="download-cv cv-secondary"
                            id="hire-me"
                            href="#contacts"
                        >
                            Hire Me <span>↗</span>
                        </a>

                    </div>

                </div>

            </div>

        </section>
    );
};

export default Image;
