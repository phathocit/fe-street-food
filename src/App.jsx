import { Route, Routes } from 'react-router-dom';
import Welcome from './pages/welcome/page';
import Map from './pages/map/page';
import NotFound from './pages/not-found/page';
import Layout from './components/Layout';

const App = () => {
	return (
		<Routes>
			<Route index element={<Welcome />} />
			<Route path='/map' element={<Layout />}>
				<Route index element={<Map />} />
			</Route>
			<Route path='*' element={<NotFound />} />
		</Routes>
	);
};

export default App;
