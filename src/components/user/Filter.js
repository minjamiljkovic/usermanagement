import React, {Component} from 'react';
import {FontAwesomeIcon} from '@fortawesome/react-fontawesome';
import {faSearch} from '@fortawesome/free-solid-svg-icons';

class Filter extends Component {
    render() {
        const { searchTerm, setSearchTerm, caseSensitive, setCaseSensitive } = this.props;

        return (
            <div className="users-controls">
                <div className="search-box">
                    <FontAwesomeIcon icon={faSearch} className="search-icon" />
                    <input
                        type="text"
                        placeholder="Search by username, email, phone, company, city..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>
                <div className="filter-options">
                    <label className="checkbox-label">
                        <input
                            type="checkbox"
                            checked={caseSensitive}
                            onChange={(e) => setCaseSensitive(e.target.checked)}
                        />
                        <span>Case Sensitive</span>
                    </label>
                </div>
            </div>
        );
    }
}

export default Filter;