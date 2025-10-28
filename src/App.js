import React, { Component } from "react";
import { getUsers } from "./api/users";
import UserManagement from "./components/user/Users";
import Layout from "./components/layout/Layout";
import './scss/index.scss';

class App extends Component {
    constructor(props) {
        super(props);
        this.state = {
            users: [],
            loading: true
        };
    }
    componentDidMount() {
        this.init();
    }
    async init() {
        this.setState({ loading: true });
        try {
            const users = await getUsers();
            this.setState({ users, loading: false });
        } catch (error) {
            this.setState({ loading: false });
        }
    }

    render() {
        const { users, loading } = this.state;
        return (
            <Layout>
                <UserManagement
                    users={users}
                    setUsers={(users) => this.setState({ users })}
                    loading={loading}
                />
            </Layout>
        );
    }
}

export default App;
