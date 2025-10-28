import React, {Component} from 'react';
import Header from './Header';
import Footer from './Footer';

class Layout extends Component {
    render() {
        const { children } = this.props;

        return (
            <div className="layout">
                <Header />
                <div className="layout-wrapper">
                    <div className="layout-content">
                        <div className="content-container">
                            {children}
                        </div>
                    </div>
                </div>
                <Footer />
            </div>
        );
    }
}

export default Layout;