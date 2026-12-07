
import '../Css/certifications.css';

import javascriptCertificate from '../thumbnails/javascript-essentials-1.png';
import honhaarCertificate from '../thumbnails/honhaar jawan prorgram.png';
import decodelabsCertificate from '../thumbnails/DecodeLabs Internship.png';

const certifications = [
    {
        id: 1,
        title: 'Virtual Full Stack Development Internship',
        organization: 'Decode Labs',
        issueDate: 'June 2026',
        credentialId: 'ESD0526218',
        image: decodelabsCertificate,
        description:
            'Gained practical experience in full-stack web development, working with frontend and backend technologies. Strengthened skills in building, integrating, and maintaining web applications.',
        verificationLink: 'https://www.decodelabs.tech/verification'
    },

    {
        id: 2,
        title: 'JavaScript Essentials 1',
        organization: 'Cisco Networking Academy',
        issueDate: 'April 11, 2026',
        credentialId: null,
        image: javascriptCertificate,
        description:
            'Demonstrated understanding of JavaScript fundamentals, including variables, data types, operators, functions, and control structures. Developed foundational programming and problem-solving skills.',
        verificationLink: 'https://www.credly.com/badges/23985714-1aef-4db0-90a7-406ecd99e39f'
    },

    {
        id: 3,
        title: 'Ecommerce with MERN Stack',
        organization: 'Honhaar Jawan Program',
        issueDate: 'August 18, 2026',
        credentialId: null,
        image: honhaarCertificate,
        description:
            'Acquired practical knowledge of developing e-commerce applications using MongoDB, Express.js, React.js, and Node.js. Explored frontend development, backend APIs, database integration, and full-stack application workflows.',
        verificationLink: 'https://honhaarjawan.net/get-certificate?verificationId=HONHAAR-C368915552'
    }
];

const Certifications = () => {
    return (
        <section className="certifications-section" id="certifications">

            <div className="certifications-wrapper">

                {/* Section Header */}

                <div className="certifications-header">

                    <h1 className="certifications-heading">
                        Certifications
                    </h1>

                    <p className="certifications-subheading">
                        Professional certifications and achievements
                    </p>

                </div>

                {/* Certifications List */}

                <div className="certifications-list">

                    {certifications.map((certification) => (

                        <div className="certification-card" key={certification.id}>

                            {/* Left Content */}

                            <div className="certification-content">

                                <div className="certification-card-header">

                                    <div className="certification-title-group">

                                        <h2 className="certification-title">
                                            {certification.title}
                                        </h2>

                                        <h3 className="certification-organization">
                                            {certification.organization}
                                        </h3>

                                    </div>

                                </div>

                                {/* Certification Details */}

                                <div className="certification-details">

                                    <p>
                                        <span>Issue Date:</span>
                                        {certification.issueDate}
                                    </p>

                                    {certification.credentialId && (
                                        <p>
                                            <span>Credential ID:</span>
                                            {certification.credentialId}
                                        </p>
                                    )}

                                    <p className="certification-description">
                                        {certification.description}
                                    </p>

                                </div>

                                {/* Verification Link */}

                                <a
                                    href={certification.verificationLink}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="certification-link"
                                >
                                    <span>Verify Credential</span>
                                    <span>↗</span>
                                </a>

                            </div>

                            {/* Right Side: Image + Certified Badge */}

                            <div className="certification-visual">

                                {certification.image && (

                                    <div className="certification-image-container">

                                        <img
                                            src={certification.image}
                                            alt={`${certification.title} certificate`}
                                            className="certification-image"
                                            loading="lazy"
                                        />

                                    </div>

                                )}

                                {/* <span className="certification-badge">
                                    Certified
                                </span> */}

                            </div>

                        </div>

                    ))}

                </div>

            </div>

        </section>
    );
};

export default Certifications;
