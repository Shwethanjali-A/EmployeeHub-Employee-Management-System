
import React, { Component } from 'react';
import EmployeeService from '../services/EmployeeService';

class CreateEmployeeComponent extends Component {
    constructor(props) {
        super(props);

        const id = this.props.match.params.id || '_add';

        this.state = {
            id: id,
            firstName: '',
            lastName: '',
            emailId: '',
            department: '',
            jobRole: '',
            phoneNumber: '',
            joiningDate: '',
            errors: {},
            saving: false
        };

        this.changeFirstNameHandler = this.changeFirstNameHandler.bind(this);
        this.changeLastNameHandler = this.changeLastNameHandler.bind(this);
        this.changeEmailHandler = this.changeEmailHandler.bind(this);
        this.changeDepartmentHandler = this.changeDepartmentHandler.bind(this);
        this.changeJobRoleHandler = this.changeJobRoleHandler.bind(this);
        this.changePhoneNumberHandler = this.changePhoneNumberHandler.bind(this);
        this.changeJoiningDateHandler = this.changeJoiningDateHandler.bind(this);
        this.saveOrUpdateEmployee = this.saveOrUpdateEmployee.bind(this);
    }

    componentDidMount() {
        if (this.state.id !== '_add') {
            EmployeeService.getEmployeeById(this.state.id)
                .then(response => {
                    const employee = response.data;

                    this.setState({
                        firstName: employee.firstName || '',
                        lastName: employee.lastName || '',
                        emailId: employee.emailId || '',
                        department: employee.department || '',
                        jobRole: employee.jobRole || '',
                        phoneNumber: employee.phoneNumber || '',
                        joiningDate: employee.joiningDate || ''
                    });
                })
                .catch(error => {
                    console.error('Unable to load employee:', error);
                    alert('Unable to load employee details.');
                });
        }
    }

    changeFirstNameHandler(event) {
        this.setState({ firstName: event.target.value });
    }

    changeLastNameHandler(event) {
        this.setState({ lastName: event.target.value });
    }

    changeEmailHandler(event) {
        this.setState({ emailId: event.target.value });
    }

    changeDepartmentHandler(event) {
        this.setState({ department: event.target.value });
    }

    changeJobRoleHandler(event) {
        this.setState({ jobRole: event.target.value });
    }

    changePhoneNumberHandler(event) {
        this.setState({ phoneNumber: event.target.value });
    }

    changeJoiningDateHandler(event) {
        this.setState({ joiningDate: event.target.value });
    }

    validateForm() {
        const errors = {};

        if (!this.state.firstName.trim()) {
            errors.firstName = 'First name is required';
        }

        if (!this.state.lastName.trim()) {
            errors.lastName = 'Last name is required';
        }

        if (
            this.state.emailId.trim() &&
            !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(this.state.emailId.trim())
        ) {
            errors.emailId = 'Enter a valid email address';
        }

        if (!this.state.department) {
            errors.department = 'Please select a department';
        }

        if (!this.state.jobRole.trim()) {
            errors.jobRole = 'Job role is required';
        }

        if (!this.state.phoneNumber.trim()) {
            errors.phoneNumber = 'Phone number is required';
        } else if (!/^[0-9]{10}$/.test(this.state.phoneNumber.trim())) {
            errors.phoneNumber = 'Enter a valid 10-digit phone number';
        }

        if (!this.state.joiningDate) {
            errors.joiningDate = 'Joining date is required';
        }

        this.setState({ errors });

        return Object.keys(errors).length === 0;
    }

    saveOrUpdateEmployee(event) {
        event.preventDefault();

        // Prevent repeated submissions
        if (this.state.saving) {
            return;
        }

        if (!this.validateForm()) {
            return;
        }

        const employee = {
            firstName: this.state.firstName.trim(),
            lastName: this.state.lastName.trim(),
            emailId: this.state.emailId.trim() || null,
            department: this.state.department,
            jobRole: this.state.jobRole.trim(),
            phoneNumber: this.state.phoneNumber.trim(),
            joiningDate: this.state.joiningDate
        };

        const isAdd = this.state.id === '_add';

        this.setState({ saving: true });

        const request = isAdd
            ? EmployeeService.createEmployee(employee)
            : EmployeeService.updateEmployee(employee, this.state.id);

        request
            .then(() => {
                this.props.history.push({
                    pathname: '/employees',
                    state: {
                        message: isAdd
                            ? 'Employee added successfully!'
                            : 'Employee updated successfully!'
                    }
                });
            })
            
.catch(error => {
    console.error('Error saving employee:', error);

    let message = 'Unable to save employee. Please try again.';

    if (!error.response) {
        message = 'Cannot connect to the server. Please check Spring Boot.';
    } else {
        const status = error.response.status;
        const backendMessage = error.response.data?.message;

        if (status === 409) {
            message = backendMessage || 'Duplicate email or phone number.';
        } else if (status === 400) {
            message = backendMessage || 'Invalid employee details. Please check your inputs.';
        } else if (status === 404) {
            message = 'Employee record not found.';
        } else if (status === 500) {
            message = 'Internal server error. Please try again later.';
        } else {
            message = backendMessage || message;
        }
    }

    alert(message);
    this.setState({ saving: false });
});

    }

    cancel() {
        this.props.history.push('/employees');
    }

    render() {
        const isAdd = this.state.id === '_add';
        const { errors, saving } = this.state;

        return (
            <div className="employee-form-container">
                <div className="form-header">
                    <h2>{isAdd ? 'Add New Employee' : 'Update Employee'}</h2>
                    <p>
                        {isAdd
                            ? 'Enter the employee details below.'
                            : 'Update the employee information below.'}
                    </p>
                </div>

                <form onSubmit={this.saveOrUpdateEmployee}>
                    <div className="form-grid">

                        <div className="form-group">
                            <label>First Name *</label>
                            <input
                                type="text"
                                placeholder="Enter first name"
                                value={this.state.firstName}
                                onChange={this.changeFirstNameHandler}
                            />
                            {errors.firstName && <small className="error-text">{errors.firstName}</small>}
                        </div>

                        <div className="form-group">
                            <label>Last Name *</label>
                            <input
                                type="text"
                                placeholder="Enter last name"
                                value={this.state.lastName}
                                onChange={this.changeLastNameHandler}
                            />
                            {errors.lastName && <small className="error-text">{errors.lastName}</small>}
                        </div>

                        <div className="form-group">
                            <label>Email Address (Optional)</label>
                            <input
                                type="email"
                                placeholder="Enter email address"
                                value={this.state.emailId}
                                onChange={this.changeEmailHandler}
                            />
                            {errors.emailId && <small className="error-text">{errors.emailId}</small>}
                        </div>

                        <div className="form-group">
                            <label>Department *</label>
                            <select
                                value={this.state.department}
                                onChange={this.changeDepartmentHandler}
                            >
                                <option value="">Select Department</option>
                                <option value="IT">IT</option>
                                <option value="HR">HR</option>
                                <option value="Finance">Finance</option>
                                <option value="Marketing">Marketing</option>
                                <option value="Sales">Sales</option>
                                <option value="Operations">Operations</option>
                            </select>
                            {errors.department && <small className="error-text">{errors.department}</small>}
                        </div>

                        <div className="form-group">
                            <label>Job Role *</label>
                            <input
                                type="text"
                                placeholder="Enter job role"
                                value={this.state.jobRole}
                                onChange={this.changeJobRoleHandler}
                            />
                            {errors.jobRole && <small className="error-text">{errors.jobRole}</small>}
                        </div>

                        <div className="form-group">
                            <label>Phone Number *</label>
                            <input
                                type="tel"
                                placeholder="10-digit phone number"
                                value={this.state.phoneNumber}
                                onChange={this.changePhoneNumberHandler}
                                maxLength="10"
                            />
                            {errors.phoneNumber && <small className="error-text">{errors.phoneNumber}</small>}
                        </div>

                        <div className="form-group">
                            <label>Joining Date *</label>
                            <input
                                type="date"
                                value={this.state.joiningDate}
                                onChange={this.changeJoiningDateHandler}
                            />
                            {errors.joiningDate && <small className="error-text">{errors.joiningDate}</small>}
                        </div>

                    </div>

                    <div className="form-actions">
                        <button
                            type="submit"
                            className="btn-primary"
                            disabled={saving}
                        >
                            {saving
                                ? 'Saving...'
                                : isAdd
                                    ? 'Add Employee'
                                    : 'Update Employee'}
                        </button>

                        <button
                            type="button"
                            className="btn-secondary"
                            onClick={() => this.cancel()}
                            disabled={saving}
                        >
                            Cancel
                        </button>
                    </div>
                </form>
            </div>
        );
    }
}

export default CreateEmployeeComponent;
