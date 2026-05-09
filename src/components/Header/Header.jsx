import { NavLink } from "react-router";
import './Header.css'

const Header = () => {
    return (
        <div>
            <h2>This is Header</h2>
            <nav>
                <NavLink to='/'>Home</NavLink>
                <NavLink to='/Mobiles'>Mobiles</NavLink>
                <NavLink to='/Laptops'>Laptops</NavLink>
                <NavLink to='/users'>Users</NavLink>
                <NavLink to='/users2'>Users2</NavLink>
                
            </nav>
        </div>
    );
};

export default Header;