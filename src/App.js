import {useEffect, useRef, useState} from "react";
import {getUsers} from "./api/users";
import UserManagement from "./components/user/Users";

import './scss/index.scss';
import Layout from "./components/layout/Layout";

function App() {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);

    const firstRender = useRef(false);

    useEffect(() => {
        init();
    }, []);

    const init = async () => {
        if (firstRender.current) return;
        firstRender.current = true;
        setLoading(true);
        try {
            const users = await getUsers();
            setUsers(users);
            setLoading(false);

        } catch (error) {
            setLoading(false);
        }
    }

    return (
        <Layout>
            <UserManagement users={users} setUsers={setUsers} loading={loading}/>
        </Layout>
    );
}

export default App;
