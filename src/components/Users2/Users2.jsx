import { use } from "react";

const Users2 = ({usersPromise}) => {

    const users2 = use(usersPromise)
   
    
    return (
        <div>
            <h2>This is Users2</h2>
        </div>
    );
};

export default Users2;