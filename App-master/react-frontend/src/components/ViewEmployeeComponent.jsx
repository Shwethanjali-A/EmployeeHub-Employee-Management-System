
import React, { Component } from 'react';
import EmployeeService from '../services/EmployeeService';

class ViewEmployeeComponent extends Component {
    constructor(props) {
        super(props);

        this.state = {
            employee: null,
            loading: true,
            error: ''
        };
    }

    componentDidMount() {
        this.loadEmployee();
    }

    loadEmployee() {
        const id = this.props.match.params.id;

        EmployeeService.getEmployeeById(id)
            .then(response => {
                this.setState({
                    employee: response.data,
                    loading: false,
                    error: ''
                });
            })
            .catch(error => {
                console.error('Unable to load employee:', error);

                this.setState({
                    loading: false,
                    error: 'Unable to load employee details.'
                });
            });
    }

    getInitials() {
        const employee = this.state.employee;

        if (!employee) return '';

        const first = employee.firstName || '';
        const last = employee.lastName || '';

        return `${first.charAt(0)}${last.charAt(0)}`.toUpperCase();
    }

    goBack = () => {
        this.props.history.push('/employees');
    };

    editEmployee = () => {
        const employee = this.state.employee;

        if (employee) {
            this.props.history.push(
                `/update-employee/${employee.id}`
            );
        }
    };

    renderDetail(label, value) {
        return (
            <div className="profile-detail-item">
                <span className="profile-detail-label">{label}</span>
                <span className="profile-detail-value">
                    {value || 'Not provided'}
                </span>
            </div>
        );
    }

    render() {
        const { employee, loading, error } = this.state;

        if (loading) {
            return (
                <div className="profile-loading">
                    Loading employee details...
                </div>
            );
        }

        if (error || !employee) {
            return (
                <div className="profile-error">
                    <h2>Employee Not Found</h2>
                    <p>{error || 'No employee information is available.'}</p>
                    <button className="profile-back-btn" onClick={this.goBack}>
                        Back to Dashboard
                    </button>
                </div>
            );
        }

        return (
            <div className="employee-profile-page">

                <div className="profile-topbar">
                    <div>
                        <h1>Employee Profile</h1>
                        <p>View complete employee information</p>
                    </div>

                    <button
                        className="profile-back-btn"
                        onClick={this.goBack}
                    >
                        ← Back to Employees
                    </button>
                </div>

                <div className="profile-main-card">

                    {/* PROFILE HEADER */}

                    <div className="profile-cover">
                        <div className="profile-main-info">

                            <div className="profile-large-avatar">
                                {this.getInitials()}
                            </div>

                            <div className="profile-heading">
                                <h2>
                                    {employee.firstName} {employee.lastName}
                                </h2>

                                <p>{employee.jobRole || 'Employee'}</p>

                                <div className="profile-tags">
                                    <span className="profile-id-tag">
                                        Employee ID: #{employee.id}
                                    </span>

                                    <span className="profile-department-tag">
                                        {employee.department || 'Unassigned'}
                                    </span>
                                </div>
                            </div>

                        </div>
                    </div>

                    {/* PROFILE DETAILS */}

                    <div className="profile-content">

                        <section className="profile-section">
                            <div className="profile-section-heading">
                                <span className="profile-section-icon">👤</span>
                                <div>
                                    <h3>Personal Information</h3>
                                    <p>Employee contact and personal details</p>
                                </div>
                            </div>

                            <div className="profile-detail-grid">
                                {this.renderDetail(
                                    'First Name',
                                    employee.firstName
                                )}

                                {this.renderDetail(
                                    'Last Name',
                                    employee.lastName
                                )}

                                {this.renderDetail(
                                    'Email Address',
                                    employee.emailId
                                )}

                                {this.renderDetail(
                                    'Phone Number',
                                    employee.phoneNumber
                                )}
                            </div>
                        </section>

                        <section className="profile-section">
                            <div className="profile-section-heading">
                                <span className="profile-section-icon">💼</span>
                                <div>
                                    <h3>Job Information</h3>
                                    <p>Employee role and work details</p>
                                </div>
                            </div>

                            <div className="profile-detail-grid">
                                {this.renderDetail(
                                    'Employee ID',
                                    `#${employee.id}`
                                )}

                                {this.renderDetail(
                                    'Department',
                                    employee.department
                                )}

                                {this.renderDetail(
                                    'Job Role',
                                    employee.jobRole
                                )}

                                {this.renderDetail(
                                    'Joining Date',
                                    employee.joiningDate
                                )}
                            </div>
                        </section>

                        <div className="profile-footer">
                            <p>EmployeeHub · Employee Management System</p>

                            <div className="profile-footer-actions">
                                <button
                                    className="profile-edit-btn"
                                    onClick={this.editEmployee}
                                >
                                    Edit Employee
                                </button>

                                <button
                                    className="profile-back-secondary"
                                    onClick={this.goBack}
                                >
                                    Back to Dashboard
                                </button>
                            </div>
                        </div>

                    </div>
                </div>
            </div>
        );
    }
}

export default ViewEmployeeComponent;
