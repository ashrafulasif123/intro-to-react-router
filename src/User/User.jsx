import { Suspense, useState } from "react";
import { Link, Navigate, useLocation, useNavigate } from "react-router";
import UserDetails2 from "../components/UserDetails2/UserDetails2";

const User = ({ user }) => {

    const [showInfo, setShowInfo] = useState(false)
    const [visitHome, setVisitHome] = useState(false)
    // const location = useLocation()
    // console.log(location)
    const { id, name, email, phone } = user

    const usersPromise = fetch(`https://jsonplaceholder.typicode.com/users/${id}`)
        .then(res => res.json())

    const userStyle = {
        border: '2px solid yellow',
        borderRadius: '20px',
        padding: '10px',
        margin: '10px'
    }

    const navigate = useNavigate()

    const handleNavigate = () => {
        navigate(`/users/${id}`)
    }

    if (visitHome) {
        return <Navigate to="/"></Navigate>
    }

    return (
        <div style={userStyle}>
            <h3>{name}</h3>
            <p>Email: {email}</p>
            <p><small>Phone: {phone}</small></p>
            <Link to={`/users/${id}`}>Show Details System-1</Link> {/*  System 1 With Link*/}
            <button onClick={handleNavigate}>Show Details System-2</button>
            <button onClick={() => navigate(`/users/${id}`)}>Show Details System-2-1</button>
            <button onClick={() => setShowInfo(!showInfo)}>{showInfo ? 'Hide' : 'Show'} info</button>
            {
                showInfo && <Suspense fallback={<p>Loading...</p>}>
                    <UserDetails2 key={user.id} usersPromise={usersPromise}></UserDetails2>
                </Suspense>
            }
            <button onClick={() => setVisitHome(true)}>Visit Home</button>
        </div>
    );
};

export default User;