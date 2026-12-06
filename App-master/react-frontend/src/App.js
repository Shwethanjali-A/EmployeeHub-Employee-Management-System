
import React from 'react';
import './App.css';

import { BrowserRouter as Router, Route, Switch } from 'react-router-dom';

import ListEmployeeComponent from './components/ListEmployeeComponent';
import HeaderComponent from './components/HeaderComponent';
import FooterComponent from './components/FooterComponent';
import CreateEmployeeComponent from './components/CreateEmployeeComponent';
import ViewEmployeeComponent from './components/ViewEmployeeComponent';

function App() {
    return (
        <Router>
            <HeaderComponent />

            <div className="container">
                <Switch>
                    <Route exact path="/" component={ListEmployeeComponent} />
                    <Route exact path="/employees" component={ListEmployeeComponent} />

                    <Route
                        exact
                        path="/add-employee"
                        component={CreateEmployeeComponent}
                    />

                    <Route
                        exact
                        path="/add-employee/:id"
                        component={CreateEmployeeComponent}
                    />

                    <Route
                        exact
                        path="/update-employee/:id"
                        component={CreateEmployeeComponent}
                    />

                    <Route
                        exact
                        path="/view-employee/:id"
                        component={ViewEmployeeComponent}
                    />
                </Switch>
            </div>

            <FooterComponent />
        </Router>
    );
}

export default App;