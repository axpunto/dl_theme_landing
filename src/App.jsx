import './App.css';
import { legal } from './content';
import { usePath } from './router';
import HomePage from './pages/HomePage';
import LicensePage from './pages/LicensePage';

const App = () => {
	const path = usePath();
	return path === legal.licenseUrl ? <LicensePage /> : <HomePage />;
};

export default App;
