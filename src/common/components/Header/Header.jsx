import logo from  '../../../assets/img/logo.png';
import { NavLink } from 'react-router';
import s from './Header.module.css';



export default function Header() {

    return (
        <nav className={s.container}>
            <NavLink to="/">
                <img src={logo} alt="logotype" className={s.logo} />
            </NavLink>

            <NavLink 
                to="/characters" 
                className={({ isActive }) => isActive ? `${s.headerLink} ${s.isActive}` : s.headerLink}
            >
                Characters
            </NavLink>

            <NavLink 
                to="/locations" 
                className={({ isActive }) => isActive ? `${s.headerLink} ${s.isActive}` : s.headerLink}
            >
                Locations
            </NavLink>

            <NavLink 
                to="/episodes" 
                className={({ isActive }) => isActive ? `${s.headerLink} ${s.isActive}` : s.headerLink}
            >
                Episodes
            </NavLink>
        </nav>
    )
}