import React, {Component} from 'react';

class Footer extends Component {
    getCurrentYear = () => {
        return new Date().getFullYear();
    };

    render() {
        const currentYear = this.getCurrentYear();

        return (
            <footer className="footer">
                <div className="footer-content">
                    <p className="footer-text">
                        © {currentYear} User Management System.
                    </p>
                    <div className="footer-links">
                        <a href="#" className="footer-link">Privacy Policy</a>
                        <a href="#" className="footer-link">Terms of Service</a>
                        <a href="#" className="footer-link">Contact</a>
                    </div>
                </div>
            </footer>
        );
    }
}

export default Footer;