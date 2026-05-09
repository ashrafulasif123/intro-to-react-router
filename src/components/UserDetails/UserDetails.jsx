import { useLoaderData, useLocation, useNavigate } from "react-router";

const UserDetails = () => {
    const user = useLoaderData()

    const location = useLocation()
    console.log(location)
    
    const {website, name} = user

    const navigate = useNavigate()

    return (
        <div>
            <h3>User Details Here</h3>
            <h5>Name: {name}</h5>
            <p>Website: {website}</p>
            <button onClick={() => navigate(-1)}>Go Back</button>
        </div>
    );
};

export default UserDetails;