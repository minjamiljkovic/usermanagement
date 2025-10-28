import React, {Component} from 'react';
import {FontAwesomeIcon} from '@fortawesome/react-fontawesome';
import {
    faBriefcase,
    faBuilding,
    faChartLine,
    faCheckCircle,
    faChevronLeft,
    faChevronRight,
    faCity,
    faEnvelope,
    faExclamationTriangle,
    faGlobe,
    faIdCard,
    faLightbulb,
    faLocationDot,
    faMailBulk,
    faPhone,
    faPlus,
    faRoad,
    faSort,
    faSortDown,
    faSortUp,
    faTrash,
    faUser,
    faUserTag,
    faXmark
} from '@fortawesome/free-solid-svg-icons';
import UserTable from './UserTable';
import UserDetails from "./UserDetails";
import Filter from "./Filter";
import LoadingSpinner from "../layout/Loading";

class UserManagement extends Component {
    constructor(props) {
        super(props);
        this.state = {
            filteredUsers: [],
            searchTerm: '',
            caseSensitive: false,
            selectedUser: null,
            showAddModal: false,
            editingUser: null,
            showDetailsModal: false,
            showDeleteModal: false,
            userToDelete: null,
            saving: false,
            showToast: false,
            toastMessage: '',
            currentPage: 1,
            itemsPerPage: 5,
            sortConfig: {key: null, direction: 'asc'},
            formData: {
                username: '',
                email: '',
                name: '',
                phone: '',
                website: '',
                street: '',
                suite: '',
                city: '',
                zipcode: '',
                companyName: '',
                companyCatchPhrase: '',
                companyBs: ''
            },
            editFormData: {
                username: '',
                email: '',
                name: '',
                phone: '',
                website: '',
                street: '',
                suite: '',
                city: '',
                zipcode: '',
                companyName: '',
                companyCatchPhrase: '',
                companyBs: ''
            }
        };
    }

    componentDidMount() {
        this.filterUsers();
    }

    componentDidUpdate(prevProps, prevState) {
        if (
            prevState.searchTerm !== this.state.searchTerm ||
            prevProps.users !== this.props.users ||
            prevState.caseSensitive !== this.state.caseSensitive
        ) {
            this.filterUsers();
        }
    }

    filterUsers = () => {
        let filtered = this.props.users;
        if (this.state.searchTerm) {
            filtered = filtered.filter(user => {
                const searchValue = this.state.caseSensitive ? this.state.searchTerm : this.state.searchTerm.toLowerCase();
                const matchField = (field) => {
                    const fieldValue = this.state.caseSensitive ? field : field.toLowerCase();
                    return fieldValue.includes(searchValue);
                };

                return matchField(user.username) ||
                    matchField(user.email) ||
                    matchField(user.name) ||
                    matchField(user.phone) ||
                    matchField(user.website) ||
                    matchField(user.company.name) ||
                    matchField(user.company.catchPhrase) ||
                    matchField(user.company.bs) ||
                    matchField(user.address.city) ||
                    matchField(user.address.suite) ||
                    matchField(user.address.street) ||
                    matchField(user.address.zipcode)
            });
        }

        this.setState({
            filteredUsers: filtered,
            currentPage: 1
        });
    };
    handleSort = (key) => {
        let direction = 'asc';
        if (this.state.sortConfig.key === key && this.state.sortConfig.direction === 'asc') {
            direction = 'desc';
        }
        this.setState({sortConfig: {key, direction}});
    };
    getSortedUsers = (users) => {
        if (!this.state.sortConfig.key) return users;

        return [...users].sort((a, b) => {
            let aValue, bValue;

            switch (this.state.sortConfig.key) {
                case 'name':
                    aValue = a.name;
                    bValue = b.name;
                    break;
                case 'email':
                    aValue = a.email;
                    bValue = b.email;
                    break;
                case 'city':
                    aValue = a.address.city;
                    bValue = b.address.city;
                    break;
                case 'company':
                    aValue = a.company.name;
                    bValue = b.company.name;
                    break;
                default:
                    return 0;
            }

            if (aValue < bValue) {
                return this.state.sortConfig.direction === 'asc' ? -1 : 1;
            }
            if (aValue > bValue) {
                return this.state.sortConfig.direction === 'asc' ? 1 : -1;
            }
            return 0;
        });
    };
    handleAddUser = () => {
        this.setState({
            formData: {
                username: '',
                email: '',
                name: '',
                phone: '',
                website: '',
                street: '',
                suite: '',
                city: '',
                zipcode: '',
                companyName: '',
                companyCatchPhrase: '',
                companyBs: ''
            },
            showAddModal: true
        });
    };
    handleEditUser = (user) => {
        this.setState({
            editingUser: user,
            editFormData: {
                username: user.username,
                email: user.email,
                name: user.name,
                phone: user.phone,
                website: user.website,
                street: user.address.street,
                suite: user.address.suite,
                city: user.address.city,
                zipcode: user.address.zipcode,
                companyName: user.company.name,
                companyCatchPhrase: user.company.catchPhrase,
                companyBs: user.company.bs
            }
        });
    };
    handleSaveEdit = () => {
        this.setState({saving: true});
        setTimeout(() => {
            this.props.setUsers(this.props.users.map(user =>
                user.id === this.state.editingUser.id
                    ? {
                        ...user,
                        email: this.state.editFormData.email,
                        name: this.state.editFormData.name,
                        phone: this.state.editFormData.phone,
                        website: this.state.editFormData.website,
                        address: {
                            ...user.address,
                            street: this.state.editFormData.street,
                            suite: this.state.editFormData.suite,
                            city: this.state.editFormData.city,
                            zipcode: this.state.editFormData.zipcode
                        },
                        company: {
                            ...user.company,
                            name: this.state.editFormData.companyName,
                            catchPhrase: this.state.editFormData.companyCatchPhrase,
                            bs: this.state.editFormData.companyBs
                        }
                    }
                    : user
            ));

            this.setState({
                saving: false,
                editingUser: null,
                toastMessage: `User "${this.state.editFormData.username}" updated successfully!`,
                showToast: true
            });
            setTimeout(() => this.setState({showToast: false}), 3000);
        }, 1000);
    };
    handleCancelEdit = () => {
        this.setState({editingUser: null});
    };
    handleViewDetails = (user) => {
        this.setState({
            selectedUser: user,
            showDetailsModal: true
        });
    };
    handleDeleteUser = (user) => {
        this.setState({
            userToDelete: user,
            showDeleteModal: true
        });
    };
    confirmDeleteUser = () => {
        this.setState({saving: true});
        setTimeout(() => {
            this.props.setUsers(this.props.users.filter(u => u.id !== this.state.userToDelete.id));
            this.setState({
                saving: false,
                showDeleteModal: false,
                toastMessage: `User "${this.state.userToDelete.username}" deleted successfully!`,
                showToast: true,
                userToDelete: null
            });
            setTimeout(() => this.setState({showToast: false}), 3000);
        }, 1000);
    };
    handleSubmitAdd = () => {
        this.setState({saving: true});
        setTimeout(() => {
            const newUser = {
                id: Math.max(...this.props.users.map(u => u.id)) + 1,
                username: this.state.formData.username,
                email: this.state.formData.email,
                name: this.state.formData.name,
                phone: this.state.formData.phone,
                website: this.state.formData.website,
                address: {
                    street: this.state.formData.street,
                    suite: this.state.formData.suite,
                    city: this.state.formData.city,
                    zipcode: this.state.formData.zipcode,
                    geo: {
                        lat: "0",
                        lng: "0"
                    }
                },
                company: {
                    name: this.state.formData.companyName,
                    catchPhrase: this.state.formData.companyCatchPhrase,
                    bs: this.state.formData.companyBs
                }
            };

            this.props.setUsers([...this.props.users, newUser]);
            this.setState({
                saving: false,
                showAddModal: false,
                toastMessage: `User "${this.state.formData.username}" created successfully!`,
                showToast: true
            });
            setTimeout(() => this.setState({showToast: false}), 3000);
        }, 1000);
    };
    handlePageChange = (pageNumber) => {
        this.setState({currentPage: pageNumber});
    };
    handleItemsPerPageChange = (newItemsPerPage) => {
        this.setState({
            itemsPerPage: newItemsPerPage,
            currentPage: 1
        });
    };
    getPageNumbers = (totalPages) => {
        const pages = [];
        const maxPagesToShow = 5;
        const currentPage = this.state.currentPage;

        if (totalPages <= maxPagesToShow + 2) {
            for (let i = 1; i <= totalPages; i++) {
                pages.push(i);
            }
        } else {
            if (currentPage <= 3) {
                for (let i = 1; i <= maxPagesToShow; i++) {
                    pages.push(i);
                }
                pages.push('...');
                pages.push(totalPages);
            } else if (currentPage >= totalPages - 2) {
                pages.push(1);
                pages.push('...');
                for (let i = totalPages - maxPagesToShow + 1; i <= totalPages; i++) {
                    pages.push(i);
                }
            } else {
                pages.push(1);
                pages.push('...');
                for (let i = currentPage - 1; i <= currentPage + 1; i++) {
                    pages.push(i);
                }
                pages.push('...');
                pages.push(totalPages);
            }
        }

        return pages;
    };
    getSortIcon = (columnKey) => {
        if (this.state.sortConfig.key !== columnKey) {
            return <FontAwesomeIcon icon={faSort} className="sort-icon"/>;
        }
        return this.state.sortConfig.direction === 'asc' ?
            <FontAwesomeIcon icon={faSortUp} className="sort-icon active"/> :
            <FontAwesomeIcon icon={faSortDown} className="sort-icon active"/>;
    };
    setSearchTerm = (value) => {
        this.setState({searchTerm: value});
    };
    setCaseSensitive = (value) => {
        this.setState({caseSensitive: value});
    };
    setFormData = (data) => {
        this.setState({formData: data});
    };
    setEditFormData = (data) => {
        this.setState({editFormData: data});
    };

    render() {
        const {users, loading} = this.props;
        const {
            filteredUsers,
            searchTerm,
            caseSensitive,
            selectedUser,
            showAddModal,
            editingUser,
            editFormData,
            showDetailsModal,
            showDeleteModal,
            userToDelete,
            saving,
            showToast,
            toastMessage,
            currentPage,
            itemsPerPage,
            formData
        } = this.state;

        const sortedUsers = this.getSortedUsers(filteredUsers);
        const indexOfLastItem = currentPage * itemsPerPage;
        const indexOfFirstItem = indexOfLastItem - itemsPerPage;
        const currentItems = sortedUsers.slice(indexOfFirstItem, indexOfLastItem);
        const totalPages = Math.ceil(sortedUsers.length / itemsPerPage);
        return (
            <div className="user-management">
                <div className="users-header">
                    <div>
                        <h1>Manage system users and information</h1>
                    </div>
                    {!showAddModal && !showDetailsModal  && (
                        <button className="btn-add-user" onClick={this.handleAddUser}>
                            <FontAwesomeIcon icon={faPlus} className="my-2"/>
                            Add New User
                        </button>
                    )}
                </div>
                {!showAddModal && !showDetailsModal  && (
                    <Filter
                        searchTerm={searchTerm}
                        setSearchTerm={this.setSearchTerm}
                        caseSensitive={caseSensitive}
                        setCaseSensitive={this.setCaseSensitive}
                    />
                )}
                {loading ? (
                    <LoadingSpinner message="Loading users..."/>
                ) : (
                    <>
                        {!showAddModal && !showDetailsModal  && (<>
                            <UserTable
                                users={currentItems}
                                sortConfig={this.state.sortConfig}
                                onSort={this.handleSort}
                                getSortIcon={this.getSortIcon}
                                onViewDetails={this.handleViewDetails}
                                onEditUser={this.handleEditUser}
                                onDeleteUser={this.handleDeleteUser}
                                editingUser={editingUser}
                                editFormData={editFormData}
                                onSaveEdit={this.handleSaveEdit}
                                onCancelEdit={this.handleCancelEdit}
                                onEditFormChange={this.setEditFormData}
                            />

                            {totalPages > 1 && (
                                <div className="pagination-container">
                                    <div className="items-per-page">
                                        <span>Items per page:</span>
                                        <select
                                            value={itemsPerPage}
                                            onChange={(e) => this.handleItemsPerPageChange(Number(e.target.value))}
                                            className="per-page-select"
                                        >
                                            <option value={5}>5</option>
                                            <option value={10}>10</option>
                                            <option value={20}>20</option>
                                            <option value={50}>50</option>
                                        </select>
                                    </div>

                                    <div className="pagination">
                                        <button
                                            onClick={() => this.handlePageChange(currentPage - 1)}
                                            disabled={currentPage === 1}
                                            className="page-btn page-btn-nav"
                                            title="Previous page"
                                        >
                                            <FontAwesomeIcon icon={faChevronLeft}/>
                                        </button>

                                        {this.getPageNumbers(totalPages).map((page, index) => (
                                            page === '...' ? (
                                                <span key={`ellipsis-${index}`} className="page-ellipsis">...</span>
                                            ) : (
                                                <button
                                                    key={page}
                                                    onClick={() => this.handlePageChange(page)}
                                                    className={`page-btn ${currentPage === page ? 'active' : ''}`}
                                                >
                                                    {page}
                                                </button>
                                            )
                                        ))}

                                        <button
                                            onClick={() => this.handlePageChange(currentPage + 1)}
                                            disabled={currentPage === totalPages}
                                            className="page-btn page-btn-nav"
                                            title="Next page"
                                        >
                                            <FontAwesomeIcon icon={faChevronRight}/>
                                        </button>
                                    </div>
                                </div>
                            )}
                        </>)}
                    </>
                )}

                {showAddModal && (
                    <div onClick={() => this.setState({showAddModal: false})}>
                        <div className="modal-content" onClick={(e) => e.stopPropagation()}>
                            <div className="modal-header">
                                <h2>
                                    <FontAwesomeIcon icon={faPlus} className="my-2"/>
                                    Add New User
                                </h2>
                                <button className="btn-close"
                                        onClick={() => this.setState({showAddModal: false})}>
                                    <FontAwesomeIcon icon={faXmark} className="my-2" style={{marginLeft: '0.8rem', marginRight: '0.8rem'}}/>
                                </button>
                            </div>

                            <div className="modal-body">
                                <div className="form-section">
                                    <h3 className="form-section-title">
                                        <FontAwesomeIcon icon={faUser} className="my-2"/>
                                        Personal Information
                                    </h3>
                                    <div className="form-grid">
                                        <div className="form-group">
                                            <label>
                                                <FontAwesomeIcon icon={faUserTag} className="my-2"/>
                                                Username<span className="danger"> * </span>
                                            </label>
                                            <input
                                                type="text"
                                                value={formData.username}
                                                onChange={(e) => this.setFormData({
                                                    ...formData,
                                                    username: e.target.value
                                                })}
                                                placeholder="Enter username"
                                            />
                                        </div>

                                        <div className="form-group">
                                            <label>
                                                <FontAwesomeIcon icon={faIdCard} className="my-2"/>
                                                Full Name<span className="danger"> * </span>
                                            </label>
                                            <input
                                                type="text"
                                                value={formData.name}
                                                onChange={(e) => this.setFormData({...formData, name: e.target.value})}
                                                placeholder="Enter full name"
                                            />
                                        </div>

                                        <div className="form-group">
                                            <label>
                                                <FontAwesomeIcon icon={faEnvelope} className="my-2"/>
                                                Email<span className="danger"> * </span>
                                            </label>
                                            <input
                                                type="email"
                                                value={formData.email}
                                                onChange={(e) => this.setFormData({...formData, email: e.target.value})}
                                                placeholder="Enter email"
                                            />
                                        </div>

                                        <div className="form-group">
                                            <label>
                                                <FontAwesomeIcon icon={faPhone} className="my-2"/>
                                                Phone<span className="danger"> * </span>
                                            </label>
                                            <input
                                                type="text"
                                                value={formData.phone}
                                                onChange={(e) => this.setFormData({...formData, phone: e.target.value})}
                                                placeholder="Enter phone"
                                            />
                                        </div>

                                        <div className="form-group full-width">
                                            <label>
                                                <FontAwesomeIcon icon={faGlobe} className="my-2"/>
                                                Website
                                            </label>
                                            <input
                                                type="text"
                                                value={formData.website}
                                                onChange={(e) => this.setFormData({
                                                    ...formData,
                                                    website: e.target.value
                                                })}
                                                placeholder="Enter website"
                                            />
                                        </div>
                                    </div>
                                </div>

                                <div className="form-section">
                                    <h3 className="form-section-title">
                                        <FontAwesomeIcon icon={faLocationDot} className="my-2"/>
                                        Address
                                    </h3>
                                    <div className="form-grid">
                                        <div className="form-group">
                                            <label>
                                                <FontAwesomeIcon icon={faRoad} className="my-2"/>
                                                Street
                                            </label>
                                            <input
                                                type="text"
                                                value={formData.street}
                                                onChange={(e) => this.setFormData({
                                                    ...formData,
                                                    street: e.target.value
                                                })}
                                                placeholder="Enter street"
                                            />
                                        </div>

                                        <div className="form-group">
                                            <label>
                                                <FontAwesomeIcon icon={faBuilding} className="my-2"/>
                                                Suite
                                            </label>
                                            <input
                                                type="text"
                                                value={formData.suite}
                                                onChange={(e) => this.setFormData({...formData, suite: e.target.value})}
                                                placeholder="Enter suite"
                                            />
                                        </div>

                                        <div className="form-group">
                                            <label>
                                                <FontAwesomeIcon icon={faCity} className="my-2"/>
                                                City
                                            </label>
                                            <input
                                                type="text"
                                                value={formData.city}
                                                onChange={(e) => this.setFormData({...formData, city: e.target.value})}
                                                placeholder="Enter city"
                                            />
                                        </div>

                                        <div className="form-group">
                                            <label>
                                                <FontAwesomeIcon icon={faMailBulk} className="my-2"/>
                                                Zipcode
                                            </label>
                                            <input
                                                type="text"
                                                value={formData.zipcode}
                                                onChange={(e) => this.setFormData({
                                                    ...formData,
                                                    zipcode: e.target.value
                                                })}
                                                placeholder="Enter zipcode"
                                            />
                                        </div>
                                    </div>
                                </div>

                                <div className="form-section">
                                    <h3 className="form-section-title">
                                        <FontAwesomeIcon icon={faBriefcase} className="my-2"/>
                                        Company Information
                                    </h3>
                                    <div className="form-grid">
                                        <div className="form-group full-width">
                                            <label>
                                                <FontAwesomeIcon icon={faBuilding} className="my-2"/>
                                                Company Name
                                            </label>
                                            <input
                                                type="text"
                                                value={formData.companyName}
                                                onChange={(e) => this.setFormData({
                                                    ...formData,
                                                    companyName: e.target.value
                                                })}
                                                placeholder="Enter company name"
                                            />
                                        </div>

                                        <div className="form-group full-width">
                                            <label>
                                                <FontAwesomeIcon icon={faLightbulb} className="my-2"/>
                                                Catch Phrase
                                            </label>
                                            <input
                                                type="text"
                                                value={formData.companyCatchPhrase}
                                                onChange={(e) => this.setFormData({
                                                    ...formData,
                                                    companyCatchPhrase: e.target.value
                                                })}
                                                placeholder="Enter catch phrase"
                                            />
                                        </div>

                                        <div className="form-group full-width">
                                            <label>
                                                <FontAwesomeIcon icon={faChartLine} className="my-2"/>
                                                Business
                                            </label>
                                            <input
                                                type="text"
                                                value={formData.companyBs}
                                                onChange={(e) => this.setFormData({
                                                    ...formData,
                                                    companyBs: e.target.value
                                                })}
                                                placeholder="Enter business"
                                            />
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="modal-footer">
                                <button type="button" className="btn-cancel"
                                        onClick={() => this.setState({showAddModal: false})}>
                                    <FontAwesomeIcon icon={faXmark} className="my-2"/>
                                    Cancel
                                </button>
                                <button
                                    type="button"
                                    className="btn-submit"
                                    onClick={this.handleSubmitAdd}
                                    disabled={saving || !formData.username || !formData.email || !formData.name || !formData.phone}
                                >
                                    {saving ? (
                                        <>
                                            <span className="spinner-border spinner-border-sm my-2"></span>
                                            Creating...
                                        </>
                                    ) : (
                                        <>
                                            <FontAwesomeIcon icon={faPlus} className="my-2"/>
                                            Create User
                                        </>
                                    )}
                                </button>
                            </div>
                        </div>
                    </div>
                )}

                {showDetailsModal && selectedUser && (
                    <UserDetails
                        user={selectedUser}
                        onClose={() => this.setState({showDetailsModal: false})}
                    />
                )}

                {showDeleteModal && userToDelete && (
                    <div className="modal-overlay" onClick={() => this.setState({showDeleteModal: false})}>
                        <div className="modal-content delete-modal" onClick={(e) => e.stopPropagation()}>
                            <div className="modal-header">
                                <h2>
                                    <FontAwesomeIcon icon={faExclamationTriangle} className="my-2"/>
                                    Confirm Delete
                                </h2>
                                <button className="btn-close"
                                        onClick={() => this.setState({showDeleteModal: false})}>&times;</button>
                            </div>

                            <div className="modal-body">
                                <div className="delete-warning">
                                    <FontAwesomeIcon icon={faExclamationTriangle} className="warning-icon"/>
                                    <p>Are you sure you want to delete user <strong>{userToDelete.username}</strong>?
                                    </p>
                                    <p>This action cannot be undone.</p>
                                </div>
                            </div>

                            <div className="modal-footer">
                                <button type="button" className="btn-cancel"
                                        onClick={() => this.setState({showDeleteModal: false})}>
                                    Cancel
                                </button>
                                <button
                                    type="button"
                                    className="btn-delete-confirm"
                                    onClick={this.confirmDeleteUser}
                                    disabled={saving}
                                >
                                    {saving ? (
                                        <>
                                            <span className="spinner-border spinner-border-sm my-2"></span>
                                            Deleting...
                                        </>
                                    ) : (
                                        <>
                                            <FontAwesomeIcon icon={faTrash} className="my-2"/>
                                            Delete User
                                        </>
                                    )}
                                </button>
                            </div>
                        </div>
                    </div>
                )}

                {showToast && (
                    <div className="toast-notification">
                        <FontAwesomeIcon icon={faCheckCircle} className="toast-icon"/>
                        <span>{toastMessage}</span>
                    </div>
                )}
            </div>
        );
    }
}

export default UserManagement;