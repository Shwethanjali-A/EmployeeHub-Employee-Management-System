
import React, { Component } from 'react'

class HeaderComponent extends Component {
    render() {
        return (
            <div>
                <header>
                    <nav className="navbar navbar-expand-md navbar-dark"
                         style={{ backgroundColor: '#172554', padding: '15px 30px' }}>
                        <div>
                            <a href="/employees"
                               className="navbar-brand"
                               style={{ fontSize: '24px', fontWeight: 'bold' }}>
                                EmployeeHub
                            </a>
                            <span style={{ color: '#cbd5e1', marginLeft: '12px' }}>
                                Employee Management System
                            </span>
                        </div>
                    </nav>
                </header>
            </div>
        )
    }
}

export default HeaderComponent
