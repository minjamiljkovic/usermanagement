import React, {Component} from 'react';
import {FontAwesomeIcon} from '@fortawesome/react-fontawesome';
import {faMoon, faSun} from '@fortawesome/free-solid-svg-icons';

class Header extends Component {
    constructor(props) {
        super(props);

        const savedTheme = localStorage.getItem('theme');
        this.state = {
            isDark: savedTheme ? savedTheme === 'dark' : true
        };
    }

    componentDidMount() {
        this.applyTheme();
    }

    componentDidUpdate(prevProps, prevState) {
        if (prevState.isDark !== this.state.isDark) {
            this.applyTheme();
        }
    }

    applyTheme = () => {
        document.documentElement.setAttribute('data-theme', this.state.isDark ? 'dark' : 'light');
        localStorage.setItem('theme', this.state.isDark ? 'dark' : 'light');
    };

    toggleTheme = () => {
        this.setState(prevState => ({
            isDark: !prevState.isDark
        }));
    };

    render() {
        const { isDark } = this.state;

        return (
            <header className="header">
                <div className="header-left">
                    <div className="logo">
                        <span className="logo-icon">UM</span>
                        <span className="logo-text">User Management</span>
                    </div>
                </div>
                <div className="header-right">
                    <button
                        className={`theme-switch ${isDark ? 'active' : ''}`}
                        onClick={this.toggleTheme}
                        aria-label="Toggle theme"
                    >
                        <span className="theme-switch-slider">
                            <FontAwesomeIcon icon={isDark ? faMoon : faSun} />
                        </span>
                    </button>
                </div>
            </header>
        );
    }
}

export default Header;