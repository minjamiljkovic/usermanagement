import React, { Component } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
    faBuilding,
    faCheckCircle,
    faEdit,
    faGlobe,
    faLocation,
    faPhone,
    faSearch,
    faTimes,
    faTrash,
    faUserShield
} from '@fortawesome/free-solid-svg-icons';

class UserTable extends Component {
    render() {
        const {
            users,
            sortConfig,
            onSort,
            getSortIcon,
            onViewDetails,
            onEditUser,
            onDeleteUser,
            editingUser,
            editFormData,
            onSaveEdit,
            onCancelEdit,
            onEditFormChange
        } = this.props;

        return (
            <div className="users-table">
                <table>
                    <thead>
                    <tr>
                        <th onClick={() => onSort('name')} className="sortable">
                            User {getSortIcon('name')}
                        </th>
                        <th onClick={() => onSort('email')} className="sortable">
                            Contact {getSortIcon('email')}
                        </th>
                        <th onClick={() => onSort('city')} className="sortable">
                            Location {getSortIcon('city')}
                        </th>
                        <th onClick={() => onSort('company')} className="sortable">
                            Company {getSortIcon('company')}
                        </th>
                        <th>Actions</th>
                    </tr>
                    </thead>
                    <tbody>
                    {users.map(user => {
                        const isEditing = editingUser && editingUser.id === user.id;

                        if (isEditing) {
                            return (
                                <tr key={user.id} className="editing-row">
                                    <td onClick={(e) => e.stopPropagation()} className="editing-cell">
                                        <div className="user-cell">
                                            <div className="user-avatar" style={{
                                                background: 'linear-gradient(135deg, rgba(0, 212, 255, 0.3) 0%, rgba(0, 150, 255, 0.3) 100%)',
                                                boxShadow: '0 0 20px rgba(0, 212, 255, 0.3)'
                                            }}>
                                                <FontAwesomeIcon icon={faUserShield} />
                                            </div>
                                            <div className="inline-edit-container">
                                                <input
                                                    type="text"
                                                    className="inline-input"
                                                    value={editFormData.name}
                                                    onChange={(e) => onEditFormChange({
                                                        ...editFormData,
                                                        name: e.target.value
                                                    })}
                                                    placeholder="Full Name"
                                                    autoFocus
                                                />
                                                <input
                                                    type="text"
                                                    className="inline-input inline-input-small"
                                                    value={editFormData.username}
                                                    disabled
                                                    style={{ marginTop: '6px' }}
                                                />
                                            </div>
                                        </div>
                                    </td>

                                    <td onClick={(e) => e.stopPropagation()} className="editing-cell">
                                        <div className="contact-cell">
                                            <div style={{ marginBottom: '8px' }}>
                                                <div className="inline-edit-label">
                                                    <FontAwesomeIcon icon={faSearch} className="label-icon" />
                                                    Email
                                                </div>
                                                <input
                                                    type="email"
                                                    className="inline-input"
                                                    value={editFormData.email}
                                                    onChange={(e) => onEditFormChange({
                                                        ...editFormData,
                                                        email: e.target.value
                                                    })}
                                                    placeholder="email@example.com"
                                                />
                                            </div>
                                            <div style={{ marginBottom: '8px' }}>
                                                <div className="inline-edit-label">
                                                    <FontAwesomeIcon icon={faPhone} className="label-icon" />
                                                    Phone
                                                </div>
                                                <input
                                                    type="text"
                                                    className="inline-input"
                                                    value={editFormData.phone}
                                                    onChange={(e) => onEditFormChange({
                                                        ...editFormData,
                                                        phone: e.target.value
                                                    })}
                                                    placeholder="+1-234-567-8900"
                                                />
                                            </div>
                                            <div>
                                                <div className="inline-edit-label">
                                                    <FontAwesomeIcon icon={faGlobe} className="label-icon" />
                                                    Website
                                                </div>
                                                <input
                                                    type="text"
                                                    className="inline-input"
                                                    value={editFormData.website}
                                                    onChange={(e) => onEditFormChange({
                                                        ...editFormData,
                                                        website: e.target.value
                                                    })}
                                                    placeholder="www.example.com"
                                                />
                                            </div>
                                        </div>
                                    </td>

                                    <td onClick={(e) => e.stopPropagation()} className="editing-cell">
                                        <div className="location-cell">
                                            <div className="inline-edit-label">
                                                <FontAwesomeIcon icon={faLocation} className="label-icon" />
                                                Location
                                            </div>
                                            <input
                                                type="text"
                                                className="inline-input"
                                                value={editFormData.street}
                                                onChange={(e) => onEditFormChange({
                                                    ...editFormData,
                                                    street: e.target.value
                                                })}
                                                placeholder="Street Address"
                                                style={{ marginBottom: '8px' }}
                                            />
                                            <input
                                                type="text"
                                                className="inline-input"
                                                value={editFormData.suite}
                                                onChange={(e) => onEditFormChange({ ...editFormData, suite: e.target.value })}
                                                placeholder="Suite/Apt"
                                                style={{ marginBottom: '8px' }}
                                            />
                                            <div className="inline-input-group">
                                                <input
                                                    type="text"
                                                    className="inline-input"
                                                    value={editFormData.city}
                                                    onChange={(e) => onEditFormChange({
                                                        ...editFormData,
                                                        city: e.target.value
                                                    })}
                                                    placeholder="City"
                                                />
                                                <input
                                                    type="text"
                                                    className="inline-input"
                                                    value={editFormData.zipcode}
                                                    onChange={(e) => onEditFormChange({
                                                        ...editFormData,
                                                        zipcode: e.target.value
                                                    })}
                                                    placeholder="ZIP"
                                                />
                                            </div>
                                        </div>
                                    </td>

                                    <td onClick={(e) => e.stopPropagation()} className="editing-cell">
                                        <div className="company-cell">
                                            <div style={{ marginBottom: '8px' }}>
                                                <div className="inline-edit-label">
                                                    <FontAwesomeIcon icon={faBuilding} className="label-icon" />
                                                    Company
                                                </div>
                                                <input
                                                    type="text"
                                                    className="inline-input"
                                                    value={editFormData.companyName}
                                                    onChange={(e) => onEditFormChange({
                                                        ...editFormData,
                                                        companyName: e.target.value
                                                    })}
                                                    placeholder="Company Name"
                                                />
                                            </div>
                                            <input
                                                type="text"
                                                className="inline-input"
                                                value={editFormData.companyCatchPhrase}
                                                onChange={(e) => onEditFormChange({
                                                    ...editFormData,
                                                    companyCatchPhrase: e.target.value
                                                })}
                                                placeholder="Catch Phrase"
                                                style={{ marginBottom: '8px' }}
                                            />
                                            <input
                                                type="text"
                                                className="inline-input"
                                                value={editFormData.companyBs}
                                                onChange={(e) => onEditFormChange({
                                                    ...editFormData,
                                                    companyBs: e.target.value
                                                })}
                                                placeholder="Business Description"
                                            />
                                        </div>
                                    </td>

                                    <td onClick={(e) => e.stopPropagation()}>
                                        <div className="action-buttons" style={{ flexDirection: 'column', gap: '10px' }}>
                                            <button
                                                className="btn-action btn-save"
                                                onClick={onSaveEdit}
                                                title="Save Changes"
                                                style={{ width: '100%' }}
                                            >
                                                <FontAwesomeIcon icon={faCheckCircle} style={{ marginRight: '8px' }} />
                                                Save
                                            </button>
                                            <button
                                                className="btn-action btn-cancel"
                                                onClick={onCancelEdit}
                                                title="Cancel"
                                                style={{ width: '100%' }}
                                            >
                                                <FontAwesomeIcon icon={faTimes} style={{ marginRight: '8px' }} />
                                                Cancel
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            );
                        }

                        return (
                            <tr key={user.id} onClick={() => onViewDetails(user)} className="clickable-row">
                                <td onClick={(e) => e.stopPropagation()}>
                                    <div className="user-cell">
                                        <div className="user-avatar">
                                            <FontAwesomeIcon icon={faUserShield} />
                                        </div>
                                        <div>
                                            <div className="user-name">{user.name}</div>
                                            <div className="user-username">@{user.username}</div>
                                        </div>
                                    </div>
                                </td>
                                <td onClick={(e) => e.stopPropagation()}>
                                    <div className="contact-cell">
                                        <div className="contact-item">
                                            <FontAwesomeIcon icon={faSearch} className="contact-icon" />
                                            {user.email}
                                        </div>
                                        <div className="contact-item">
                                            <FontAwesomeIcon icon={faPhone} className="contact-icon" />
                                            {user.phone}
                                        </div>
                                        <div className="contact-item">
                                            <FontAwesomeIcon icon={faGlobe} className="contact-icon" />
                                            {user.website}
                                        </div>
                                    </div>
                                </td>
                                <td onClick={(e) => e.stopPropagation()}>
                                    <div className="location-cell">
                                        <div className="location-line">{user.address.street}, {user.address.suite}</div>
                                        <div className="location-line">{user.address.city} {user.address.zipcode}</div>
                                    </div>
                                </td>
                                <td onClick={(e) => e.stopPropagation()}>
                                    <div className="company-cell">
                                        <div className="company-name">
                                            <FontAwesomeIcon icon={faBuilding} className="me-1" />
                                            {user.company.name}
                                        </div>
                                        <div className="company-catchphrase">{user.company.catchPhrase}</div>
                                    </div>
                                </td>
                                <td onClick={(e) => e.stopPropagation()}>
                                    <div className="action-buttons">
                                        <button
                                            className="btn-action btn-view"
                                            onClick={() => onViewDetails(user)}
                                            title="View Details"
                                        >
                                            <FontAwesomeIcon icon={faSearch} />
                                        </button>
                                        <button
                                            className="btn-action btn-edit"
                                            onClick={() => onEditUser(user)}
                                            title="Edit User"
                                        >
                                            <FontAwesomeIcon icon={faEdit} />
                                        </button>
                                        <button
                                            className="btn-action btn-delete"
                                            onClick={() => onDeleteUser(user)}
                                            title="Delete User"
                                        >
                                            <FontAwesomeIcon icon={faTrash} />
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        );
                    })}
                    </tbody>
                </table>
            </div>
        );
    }
}

export default UserTable;