
import React, { Component } from 'react';
import EmployeeService from '../services/EmployeeService';

class ListEmployeeComponent extends Component {
    constructor(props) {
        super(props);

        this.state = {
            employees: [],
            currentPage: 1,
            employeesPerPage: 5,
            searchText: '',
            selectedDepartment: 'All',
            message: this.props.location?.state?.message || ''
        };
    }

    componentDidMount() {
        this.loadEmployees();
    }

    loadEmployees() {
        EmployeeService.getEmployees()
            .then(response => {
                this.setState({ employees: response.data });
            })
            .catch(error => {
                console.error('Unable to load employees:', error);
            });
    }

    addEmployee = () => {
        this.props.history.push('/add-employee');
    };

    editEmployee = id => {
        this.props.history.push(`/update-employee/${id}`);
    };

    viewEmployee = id => {
        this.props.history.push(`/view-employee/${id}`);
    };

    deleteEmployee = id => {
        if (!window.confirm('Are you sure you want to delete this employee?')) {
            return;
        }

        EmployeeService.deleteEmployee(id)
            .then(() => {
                this.setState({
                    message: 'Employee deleted successfully!'
                });
                this.loadEmployees();
            })
            .catch(error => {
                console.error('Unable to delete employee:', error);
                alert('Unable to delete employee.');
            });
    };

    handleSearch = event => {
        this.setState({
            searchText: event.target.value,
            currentPage: 1
        });
    };

    handleDepartmentChange = event => {
        this.setState({
            selectedDepartment: event.target.value,
            currentPage: 1
        });
    };

    changePage = page => {
        this.setState({ currentPage: page });
    };

    getInitials(employee) {
        const first = employee.firstName || '';
        const last = employee.lastName || '';

        return `${first.charAt(0)}${last.charAt(0)}`.toUpperCase();
    }

    getDepartmentClass(department) {
        const value = (department || '').toLowerCase();

        const classes = {
            it: 'department-it',
            hr: 'department-hr',
            finance: 'department-finance',
            sales: 'department-sales',
            marketing: 'department-marketing',
            operations: 'department-operations'
        };

        return classes[value] || 'department-default';
    }

    render() {
        const {
            employees,
            currentPage,
            employeesPerPage,
            searchText,
            selectedDepartment,
            message
        } = this.state;

        const filteredEmployees = employees.filter(employee => {
            const fullName =
                `${employee.firstName || ''} ${employee.lastName || ''}`.toLowerCase();

            const search = searchText.toLowerCase();

            const matchesSearch =
                fullName.includes(search) ||
                (employee.emailId || '').toLowerCase().includes(search) ||
                (employee.department || '').toLowerCase().includes(search) ||
                (employee.jobRole || '').toLowerCase().includes(search);

            const matchesDepartment =
                selectedDepartment === 'All' ||
                employee.department === selectedDepartment;

            return matchesSearch && matchesDepartment;
        });

        const totalPages = Math.max(
            1,
            Math.ceil(filteredEmployees.length / employeesPerPage)
        );

        const safePage = Math.min(currentPage, totalPages);
        const startIndex = (safePage - 1) * employeesPerPage;

        const currentEmployees = filteredEmployees.slice(
            startIndex,
            startIndex + employeesPerPage
        );

        const departments = [
            ...new Set(
                employees.map(employee => employee.department).filter(Boolean)
            )
        ];

        const employeesWithEmail = employees.filter(
            employee => employee.emailId && employee.emailId.trim() !== ''
        ).length;

        return (
            <div className="dashboard">

                <div className="dashboard-header">
                    <div>
                        <h1>Employee Dashboard</h1>
                        <p>Manage your organization's employee information.</p>
                    </div>

                    <button className="btn-primary" onClick={this.addEmployee}>
                        + Add Employee
                    </button>
                </div>

                {message && (
                    <div className="success-message">
                        {message}
                    </div>
                )}

                <div className="stats-container">

                    <div className="stat-card">
                        <div className="stat-icon icon-blue">
                            <span>♙</span>
                        </div>
                        <div className="stat-content">
                            <h3>Total Employees</h3>
                            <h2>{employees.length}</h2>
                        </div>
                    </div>

                    <div className="stat-card">
                        <div className="stat-icon icon-purple">
                            <span>▦</span>
                        </div>
                        <div className="stat-content">
                            <h3>Total Departments</h3>
                            <h2>{departments.length}</h2>
                        </div>
                    </div>

                    <div className="stat-card">
                        <div className="stat-icon icon-green">
                            <span>✉</span>
                        </div>
                        <div className="stat-content">
                            <h3>Employees With Email</h3>
                            <h2>{employeesWithEmail}</h2>
                        </div>
                    </div>

                </div>

                <div className="employee-list-section">

                    <div className="list-header">
                        <div>
                            <h2>Employee Directory</h2>
                            <p className="directory-subtitle">
                                View and manage your team members
                            </p>
                        </div>

                        <span className="employee-count">
                            {filteredEmployees.length} employees found
                        </span>
                    </div>

                    <div className="filter-container">
                        <input
                            type="text"
                            placeholder="Search by name, email, department or role..."
                            value={searchText}
                            onChange={this.handleSearch}
                        />

                        <select
                            value={selectedDepartment}
                            onChange={this.handleDepartmentChange}
                        >
                            <option value="All">All Departments</option>

                            {departments.map(department => (
                                <option key={department} value={department}>
                                    {department}
                                </option>
                            ))}
                        </select>
                    </div>

                    <div className="table-responsive">
                        <table className="employee-table">
                            <thead>
                                <tr>
                                    <th>ID</th>
                                    <th>Employee</th>
                                    <th>Email</th>
                                    <th>Department</th>
                                    <th>Job Role</th>
                                    <th>Phone</th>
                                    <th>Joining Date</th>
                                    <th>Actions</th>
                                </tr>
                            </thead>

                            <tbody>
                                {currentEmployees.length > 0 ? (
                                    currentEmployees.map(employee => (
                                        <tr key={employee.id}>
                                            <td>#{employee.id}</td>

                                            <td>
                                                <div className="employee-identity">
                                                    <div className="employee-avatar">
                                                        {this.getInitials(employee)}
                                                    </div>

                                                    <div className="employee-name">
                                                        <strong>
                                                            {employee.firstName} {employee.lastName}
                                                        </strong>
                                                        <small>
                                                            ID: {employee.id}
                                                        </small>
                                                    </div>
                                                </div>
                                            </td>

                                            <td>
                                                {employee.emailId || 'Not provided'}
                                            </td>

                                            <td>
                                                <span className={`department-badge ${this.getDepartmentClass(employee.department)}`}>
                                                    {employee.department || 'Unassigned'}
                                                </span>
                                            </td>

                                            <td>{employee.jobRole || '-'}</td>
                                            <td>{employee.phoneNumber || '-'}</td>
                                            <td>{employee.joiningDate || '-'}</td>

                                            <td>
                                                <div className="action-buttons">
                                                    <button
                                                        className="btn-view"
                                                        onClick={() => this.viewEmployee(employee.id)}
                                                    >
                                                        View
                                                    </button>

                                                    <button
                                                        className="btn-edit"
                                                        onClick={() => this.editEmployee(employee.id)}
                                                    >
                                                        Edit
                                                    </button>

                                                    <button
                                                        className="btn-delete"
                                                        onClick={() => this.deleteEmployee(employee.id)}
                                                    >
                                                        Delete
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))
                                ) : (
                                    <tr>
                                        <td colSpan="8" className="empty-message">
                                            No employees found.
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>

                    <div className="pagination">
                        <button
                            disabled={safePage === 1}
                            onClick={() => this.changePage(safePage - 1)}
                        >
                            Previous
                        </button>

                        <span>
                            Page {safePage} of {totalPages}
                        </span>

                        <button
                            disabled={safePage >= totalPages}
                            onClick={() => this.changePage(safePage + 1)}
                        >
                            Next
                        </button>
                    </div>

                </div>
            </div>
        );
    }
}

export default ListEmployeeComponent;
