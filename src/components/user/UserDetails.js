import React, {Component} from 'react';
import {FontAwesomeIcon} from '@fortawesome/react-fontawesome';
import {
    faBriefcase,
    faBuilding,
    faChartLine,
    faCity,
    faEnvelope,
    faGlobe,
    faIdCard,
    faLightbulb,
    faLocationDot,
    faMailBulk,
    faMapMarkerAlt,
    faPhone,
    faRoad,
    faUser,
    faUserShield,
    faUserTag,
    faXmark
} from '@fortawesome/free-solid-svg-icons';

class UserDetails extends Component {
    render() {
        const { user, onClose } = this.props;

        return (
            <div onClick={onClose}>
                <div className="modal-content details-modal" onClick={(e) => e.stopPropagation()}>
                    <div className="modal-header">
                        <h2>
                            <FontAwesomeIcon icon={faUserShield} className="my-2" />
                            User Details
                        </h2>
                        <button className="btn-close" onClick={onClose}>
                            <FontAwesomeIcon icon={faXmark} />
                        </button>
                    </div>

                    <div className="modal-body">
                        <div className="details-section">
                            <h3 className="details-section-title">
                                <FontAwesomeIcon icon={faUser} className="my-2" />
                                Personal Information
                            </h3>
                            <div className="details-grid">
                                <div className="detail-item">
                                    <span className="detail-label">
                                        <FontAwesomeIcon icon={faIdCard} className="my-2" />
                                        Name:
                                    </span>
                                    <span className="detail-value">{user.name}</span>
                                </div>
                                <div className="detail-item">
                                    <span className="detail-label">
                                        <FontAwesomeIcon icon={faUserTag} className="my-2" />
                                        Username:
                                    </span>
                                    <span className="detail-value">@{user.username}</span>
                                </div>
                                <div className="detail-item">
                                    <span className="detail-label">
                                        <FontAwesomeIcon icon={faEnvelope} className="my-2" />
                                        Email:
                                    </span>
                                    <span className="detail-value">{user.email}</span>
                                </div>
                                <div className="detail-item">
                                    <span className="detail-label">
                                        <FontAwesomeIcon icon={faPhone} className="my-2" />
                                        Phone:
                                    </span>
                                    <span className="detail-value">{user.phone}</span>
                                </div>
                                <div className="detail-item">
                                    <span className="detail-label">
                                        <FontAwesomeIcon icon={faGlobe} className="my-2" />
                                        Website:
                                    </span>
                                    <span className="detail-value">{user.website}</span>
                                </div>
                            </div>
                        </div>

                        <div className="details-section">
                            <h3 className="details-section-title">
                                <FontAwesomeIcon icon={faLocationDot} className="my-2" />
                                Address
                            </h3>
                            <div className="details-grid">
                                <div className="detail-item">
                                    <span className="detail-label">
                                        <FontAwesomeIcon icon={faRoad} className="my-2" />
                                        Street:
                                    </span>
                                    <span className="detail-value">{user.address.street}</span>
                                </div>
                                <div className="detail-item">
                                    <span className="detail-label">
                                        <FontAwesomeIcon icon={faBuilding} className="my-2" />
                                        Suite:
                                    </span>
                                    <span className="detail-value">{user.address.suite}</span>
                                </div>
                                <div className="detail-item">
                                    <span className="detail-label">
                                        <FontAwesomeIcon icon={faCity} className="my-2" />
                                        City:
                                    </span>
                                    <span className="detail-value">{user.address.city}</span>
                                </div>
                                <div className="detail-item">
                                    <span className="detail-label">
                                        <FontAwesomeIcon icon={faMailBulk} className="my-2" />
                                        Zipcode:
                                    </span>
                                    <span className="detail-value">{user.address.zipcode}</span>
                                </div>
                                <div className="detail-item">
                                    <span className="detail-label">
                                        <FontAwesomeIcon icon={faMapMarkerAlt} className="my-2" />
                                        Coordinates:
                                    </span>
                                    <span className="detail-value">
                                        Lat: {user.address.geo.lat}, Lng: {user.address.geo.lng}
                                    </span>
                                </div>
                            </div>
                        </div>

                        <div className="details-section">
                            <h3 className="details-section-title">
                                <FontAwesomeIcon icon={faBriefcase} className="my-2" />
                                Company Information
                            </h3>
                            <div className="details-grid">
                                <div className="detail-item">
                                    <span className="detail-label">
                                        <FontAwesomeIcon icon={faBuilding} className="my-2" />
                                        Company:
                                    </span>
                                    <span className="detail-value">{user.company.name}</span>
                                </div>
                                <div className="detail-item full-width">
                                    <span className="detail-label">
                                        <FontAwesomeIcon icon={faLightbulb} className="my-2" />
                                        Catch Phrase:
                                    </span>
                                    <span className="detail-value">{user.company.catchPhrase}</span>
                                </div>
                                <div className="detail-item full-width">
                                    <span className="detail-label">
                                        <FontAwesomeIcon icon={faChartLine} className="my-2" />
                                        Business:
                                    </span>
                                    <span className="detail-value">{user.company.bs}</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="modal-footer">
                        <button type="button" className="btn-cancel" onClick={onClose}>
                            <FontAwesomeIcon icon={faXmark} className="my-2" />
                            Close
                        </button>
                    </div>
                </div>
            </div>
        );
    }
}

export default UserDetails;