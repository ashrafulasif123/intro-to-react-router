import { use } from "react";

const UserDetails2 = ({usersPromise}) => {
    const {name, username} = use(usersPromise)
   
    return (
        <div>
            <p><small>User Name: {username}</small></p>
            <p>{name}</p>
        </div>
    );
};

export default UserDetails2;