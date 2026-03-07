import { Marker, Circle, Popup, Tooltip } from 'react-leaflet';
import L from 'leaflet';
// const userIcon = new L.Icon({
// 	iconUrl: 'https://maps.gstatic.com/mapfiles/ms2/micons/man.png',
// 	iconSize: [32, 32], // size icon
// 	iconAnchor: [16, 32], // chân icon
// 	popupAnchor: [0, -32], // vị trí popup
// });
const MyMaker = ({ position }) => {
	return (
		<>
			<Marker position={[position.lat, position.lng]} icon={gpsPulseIcon}>
				{/* <Popup> 📍 Bạn đang ở đây</Popup> */}

				<Tooltip permanent direction='top' offset={[0, -20]}>
					📍 Bạn đang ở đây
				</Tooltip>
			</Marker>
			{/* <Circle
				center={[position.lat, position.lng]}
				radius={50}
				pathOptions={{
					color: '#ff6900',
					fillColor: '#f4a066',
					fillOpacity: 0.3,
				}}
			/> */}
		</>
	);
};

export default MyMaker;

const gpsPulseIcon = L.divIcon({
	className: '',
	html: `<div class="gps-pulse"></div>`,
	iconSize: [20, 20],
	iconAnchor: [10, 10],
});
