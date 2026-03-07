import { memo } from 'react';
import { Marker, Popup, Circle } from 'react-leaflet';
import L from 'leaflet';

const userIcon = new L.Icon({
	iconUrl: 'https://maps.gstatic.com/mapfiles/ms2/micons/orange-dot.png',
	iconSize: [32, 32],
});
const PlaceMarker = memo(({ place, onSelect }) => {
	return (
		<>
			<Marker
				position={[place.lat, place.lng]}
				eventHandlers={{
					click: () => onSelect(place),
				}}
				icon={userIcon}
			>
				<Popup>
					<strong>{place.name}</strong>
				</Popup>
			</Marker>

			<Circle
				center={[place.lat, place.lng]}
				radius={50}
				pathOptions={{
					color: '#ff6900',
					fillColor: '#f4a066',
					fillOpacity: 0.3,
				}}
			/>
		</>
	);
});

export default PlaceMarker;
