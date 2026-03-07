import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';

import 'leaflet/dist/leaflet.css';

import './index.css';
import App from './App.jsx';
import { BrowserRouter } from 'react-router-dom';
import { AppProviders } from './context/index.jsx';

createRoot(document.getElementById('root')).render(
	<StrictMode>
		<AppProviders>
			<BrowserRouter>
				<App />
			</BrowserRouter>
		</AppProviders>
	</StrictMode>,
);
