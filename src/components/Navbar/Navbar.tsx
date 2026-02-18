import "./Navbar.css"
import {FiSearch, FiHelpCircle, FiSettings} from "react-icons/fi";


const Navbar = () => {
    return(
        <header className="navbar">
            <div className="navbar-left">

            </div>

            <nav className="navbar-center">
                <a className='nav-item active'>Dashboard</a>
                <a className='nav-item active'>Data Stream</a>
                <a className='nav-item active'>Analysis</a>
                <a className='nav-item active'>User</a>
            </nav>

            <div className='navbar-right'>
                <FiSearch />
                <FiHelpCircle />
                <FiSettings />
            </div>
        </header>

    );
};

export default Navbar;