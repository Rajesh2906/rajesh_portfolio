import "./ContactInfo.css";

function ContactInfo(params) {
    return (
        <div className="contact-info-container">
            <h1>Contact Info</h1>
            <hr/>
            <div>
                <h3>Location</h3>
                <p>Hyderabad, India</p>
            </div>
            <div>
                <h3>Phone</h3>
                <p>+91 9398419855</p>
            </div>
            <div>
                <h3>Email</h3>
                <p>chagantipati.rajesh09@gmail.com</p>
            </div>
            <div>
                <h3>LinkedIn</h3>
                <p><a href="https://www.linkedin.com/in/rajesh-ch-5b3341180/" target="_blank" rel="noopener noreferrer">linkedin.com/in/rajesh-ch-5b3341180</a></p>
            </div>
            <div>
                <h3>GitHub</h3>
                <p><a href="https://github.com/Rajesh2906" target="_blank" rel="noopener noreferrer">github.com/Rajesh2906</a></p>
            </div>
        </div>
    );
}

export default ContactInfo;