
import '../Css/budget_tracker.css';

import textutilsVideo from '../projects.videos/textutil video.mp4';

const Textutils = () => {
    return (
        <div className="budget-tracker-app">
            <div className="budget-tracker-app-video-section">

                <video
                    src={textutilsVideo}
                    className="budget_video"
                    controls
                    autoPlay
                    muted
                    loop
                />

                <h1 className="budget-tracker-heading">
                    TextUtils
                </h1>

                <p className="budget-tracker-description">
                    TextUtils is a text analyzing tool developed to help users
                    manipulate and analyze their text efficiently. This web
                    application provides features such as counting words and
                    characters, as well as various text transformations. The
                    user-friendly interface is built using HTML, CSS,
                    Bootstrap, and React.js.

                    <br /><br />

                    The application provides real-time insights into text,
                    displaying word and character counts as users type.
                    This feature is useful for content creators and students
                    who need to meet specific length requirements.
                </p>

                {/* Features */}

                <div className="features-section">

                    <h3 className="features-heading">
                        Features
                    </h3>

                    <div className="feature-item">

                        <h4 className="pages-heading">
                            Word Count
                        </h4>

                        <ul className="pages-list">
                            <li>
                                Displays the number of words in the input text.
                            </li>
                        </ul>

                    </div>

                    <div className="feature-item">

                        <h4 className="pages-heading">
                            Character Count
                        </h4>

                        <ul className="pages-list">
                            <li>
                                Shows the total number of characters in
                                the input text.
                            </li>
                        </ul>

                    </div>

                    <div className="feature-item">

                        <h4 className="pages-heading">
                            Uppercase
                        </h4>

                        <ul className="pages-list">
                            <li>
                                Converts all text to uppercase.
                            </li>
                        </ul>

                    </div>

                    <div className="feature-item">

                        <h4 className="pages-heading">
                            Lowercase
                        </h4>

                        <ul className="pages-list">
                            <li>
                                Converts all text to lowercase.
                            </li>
                        </ul>

                    </div>

                    <div className="feature-item">

                        <h4 className="pages-heading">
                            Remove Spaces
                        </h4>

                        <ul className="pages-list">
                            <li>
                                Eliminates blank spaces from the text.
                            </li>
                        </ul>

                    </div>

                    <div className="feature-item">

                        <h4 className="pages-heading">
                            Copy Text
                        </h4>

                        <ul className="pages-list">
                            <li>
                                Copies the processed text to the clipboard.
                            </li>
                        </ul>

                    </div>

                    <div className="feature-item">

                        <h4 className="pages-heading">
                            Clear Text
                        </h4>

                        <ul className="pages-list">
                            <li>
                                Clears the input and output areas.
                            </li>
                        </ul>

                    </div>

                    <div className="feature-item">

                        <h4 className="pages-heading">
                            Undo / Redo
                        </h4>

                        <ul className="pages-list">
                            <li>
                                Reverts and reapplies the last action.
                            </li>
                        </ul>

                    </div>

                    <div className="feature-item">

                        <h4 className="pages-heading">
                            Start Listening
                        </h4>

                        <ul className="pages-list">
                            <li>
                                Activates speech-to-text functionality.
                            </li>
                        </ul>

                    </div>

                    <div className="feature-item">

                        <h4 className="pages-heading">
                            Speak Text
                        </h4>

                        <ul className="pages-list">
                            <li>
                                Uses text-to-speech to read the text aloud.
                            </li>
                        </ul>

                    </div>

                    <div className="feature-item">

                        <h4 className="pages-heading">
                            Extract Links
                        </h4>

                        <ul className="pages-list">
                            <li>
                                Scans text to find hyperlinks.
                            </li>
                        </ul>

                    </div>

                    <div className="feature-item">

                        <h4 className="pages-heading">
                            Extract Numbers
                        </h4>

                        <ul className="pages-list">
                            <li>
                                Isolates numerical values from the text.
                            </li>
                        </ul>

                    </div>

                    <div className="feature-item">

                        <h4 className="pages-heading">
                            Extract Letters
                        </h4>

                        <ul className="pages-list">
                            <li>
                                Pulls out alphabetical characters.
                            </li>
                        </ul>

                    </div>

                    <div className="feature-item">

                        <h4 className="pages-heading">
                            Extract Special Characters
                        </h4>

                        <ul className="pages-list">
                            <li>
                                Identifies and extracts special characters
                                and symbols.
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
                                JavaScript
                            </span>

                            <span className="frontend-technologies">
                                Bootstrap
                            </span>
                        </div>

                    </div>

                    {/* Project Links */}

                    <div className="project-links">

                        <h4 className="front-end-heading">
                            GitHub Repository
                        </h4>

                        <a
                            href="https://github.com/zahoor-khan178/Textutils"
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
                            href="https://zahoor-khan178.github.io/Textutils/"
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

export default Textutils;
