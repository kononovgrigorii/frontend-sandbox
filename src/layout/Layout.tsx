import { NavLink, Outlet } from 'react-router';
import { useTheme } from '../theme/useTheme';

export const Layout = () => {
	const { theme, toggleTheme } = useTheme();
	return (
		<div className={`app ${theme}`}>
			<button onClick={toggleTheme}>Toggle</button>
			<nav>
				<NavLink to={'/'}>Главная</NavLink>
				<NavLink to={'/about'}>О сайте</NavLink>
			</nav>
			<div>
				<Outlet />
			</div>
		</div>
	);
};
