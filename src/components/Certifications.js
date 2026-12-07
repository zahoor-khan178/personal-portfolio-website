

import '../Css/certifications.css';

const certifications = [
    {
        id: 1,
        title: 'Virtual Full Stack Development Internship',
        organization: 'Decode Labs',
        issueDate: 'June 2026',
        credentialId: 'ESD0526218',
        verificationLink: 'https://www.decodelabs.tech/verification'
    },

    {
        id: 2,
        title: 'JavaScript Essentials 1',
        organization: 'Cisco Networking Academy',
        issueDate: 'April 11, 2026',
        credentialId: null,
        verificationLink: 'https://www.credly.com/badges/23985714-1aef-4db0-90a7-406ecd99e39f'
    },

    {
        id: 3,
        title: 'Ecommerce with MERN Stack',
        organization: 'Honhaar Jawan Program ',
        issueDate: 'August 18, 2026 ',
        credentialId: null,
        verificationLink: ': https://honhaarjawan.net/get-certificate?verificationId=HONHAAR-C368915552'
    }

    // Add new certifications here
];

const Certifications = () => {
    return (
        <section className="certifications-section" id="certifications">

            <div className="certifications-wrapper">

                <div className="certifications-header">
                    <h1 className="certifications-heading">
                        Certifications
                    </h1>

                    <p className="certifications-subheading">
                        Professional certifications and achievements
                    </p>
                </div>

                <div className="certifications-list">

                    {certifications.map((certification) => (

                        <div className="certification-card" key={certification.id}>

                            <div className="certification-card-header">

                                <div className="certification-title-group">

                                    <h2 className="certification-title">
                                        {certification.title}
                                    </h2>

                                    <h3 className="certification-organization">
                                        {certification.organization}
                                    </h3>

                                </div>

                                <span className="certification-badge">
                                    Certified
                                </span>

                            </div>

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

                            </div>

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

                    ))}

                </div>

            </div>

        </section>
    );
};

export default Certifications;
