import { useMap } from 'react-leaflet';
import useGeoLocation from '../hooks/useGeoLocation';
import { LocateFixed } from 'lucide-react';

const FabGPS = () => {
	const position = useGeoLocation();
	const map = useMap();

	const handleGoToUser = (e) => {
		e.preventDefault();
		e.stopPropagation();
		if (!position) return;
		map.flyTo([position.lat, position.lng], 18, {
			animate: true,
			duration: 1,
		});
	};

	return (
		<button
			onClick={(e) => handleGoToUser(e)}
			className='w-12 h-12 rounded-full bg-white shadow-lg flex items-center justify-center hover:scale-90 transition-all duration-300'
		>
			<LocateFixed className='text-orange-600' />
		</button>
	);
};

export default FabGPS;
