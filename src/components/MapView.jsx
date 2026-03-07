import { useState } from 'react';
import { MapContainer, TileLayer } from 'react-leaflet';

import useGeoLocation from '../hooks/useGeoLocation';
import useWatchLocation from '../hooks/useWatchLocation';
import { places } from '../fakeData/places';

import SearchBar from './SearchBar';
import FabGPS from './FabGPS';
import BottomSheet from './BottomSheet';
import PlaceMarker from './PlaceMarker';
import MyMaker from './MyMaker';
import MapClickHandler from './MapClickHandler';
import RecenterMap from './RecenterMap';
/* ---------------- COMPONENT ---------------- */
const MapView = () => {
	const position = useGeoLocation();
	const [isLocked, setIsLocked] = useState(true); // Mặc định là tự động bám theo
	// const lastPlaceId = useRef(null);
	const [selectedPlace, setSelectedPlace] = useState(null);

	/* ---------- Watch Location ---------- */
	const userLocation = useWatchLocation(places, 15);

	if (!position) {
		return (
			<div className='h-full w-full flex flex-col items-center justify-center bg-slate-50'>
				<div className='animate-spin rounded-full h-12 w-12 border-b-2 border-orange-500 mb-4' />
				<p className='font-bold text-xl text-orange-500'>
					Đang xác định vị trí...
				</p>
			</div>
		);
	}

	return (
		<div className='h-full w-full relative overflow-hidden'>
			<button
				onClick={() => setIsLocked(!isLocked)}
				className={`absolute top-20 right-4 z-[1100] p-3 rounded-full shadow-lg transition-all ${
					isLocked ? 'bg-orange-500 text-white' : 'bg-white text-gray-600'
				}`}
				title={isLocked ? 'Mở khóa bản đồ' : 'Khóa theo vị trí của tôi'}
			>
				{/* Icon cái tâm ngắm hoặc cái khóa */}
				{isLocked ? (
					<svg
						xmlns='http://www.w3.org/2000/svg'
						className='h-6 w-6'
						fill='none'
						viewBox='0 0 24 24'
						stroke='currentColor'
					>
						<path
							strokeLinecap='round'
							strokeLinejoin='round'
							strokeWidth={2}
							d='M15 12a3 3 0 11-6 0 3 3 0 016 0z'
						/>
						<path
							strokeLinecap='round'
							strokeLinejoin='round'
							strokeWidth={2}
							d='M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z'
						/>
					</svg>
				) : (
					<svg
						xmlns='http://www.w3.org/2000/svg'
						className='h-6 w-6'
						fill='none'
						viewBox='0 0 24 24'
						stroke='currentColor'
					>
						<path
							strokeLinecap='round'
							strokeLinejoin='round'
							strokeWidth={2}
							d='M5.636 18.364A9 9 0 0116.364 5.636m-1.414 1.414L5.636 18.364'
						/>
					</svg>
				)}
			</button>
			<MapContainer
				center={[position.lat, position.lng]}
				zoom={16}
				className='h-full w-full relative z-0'
			>
				{/* TILE */}
				<TileLayer
					url='https://tiles.stadiamaps.com/tiles/outdoors/{z}/{x}/{y}{r}.png'
					attribution='&copy; OpenStreetMap &copy; Stadia Maps'
				/>
				{/* <TileLayer
					url={`https://{s}.tile.jawg.io/jawg-light/{z}/{x}/{y}{r}.png?access-token=${import.meta.env.VITE_JAWG_TOKEN}`}
					attribution='&copy; Jawg Maps & OpenStreetMap'
				/> */}

				{/* USER */}
				{userLocation && <MyMaker position={userLocation} />}
				{/* Tự động trượt map theo User */}
				{userLocation && (
					<RecenterMap isLocked={isLocked} position={userLocation} />
				)}

				{/* PLACES */}
				{places.map((place) => (
					<PlaceMarker
						key={place.id}
						place={place}
						onSelect={setSelectedPlace}
					/>
				))}

				{/* FAB */}
				<div className='absolute right-4 bottom-32 z-1000 flex flex-col gap-3'>
					<FabGPS />
				</div>

				<MapClickHandler
					setIsLocked={setIsLocked}
					setSelectedPlace={setSelectedPlace}
				/>

				{/* SEARCH */}
				<div className='absolute top-4 left-1/2 -translate-x-1/2 z-1000 w-[92%] max-w-md'>
					<SearchBar places={places} onSelectPlace={setSelectedPlace} />
				</div>
			</MapContainer>
			{/* BOTTOM SHEET */}
			<BottomSheet place={selectedPlace} />
		</div>
	);
};

export default MapView;
