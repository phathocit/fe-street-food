import { useEffect } from 'react';
import { useMap } from 'react-leaflet';

const RecenterMap = ({ position, isLocked }) => {
	const map = useMap(); // Truy cập trực tiếp vào đối tượng Leaflet map

	useEffect(() => {
		// Chỉ tự động trượt khi state isLocked là true
		if (position && isLocked) {
			map.flyTo([position.lat, position.lng], map.getZoom(), {
				animate: true,
				duration: 1,
			});
		}
	}, [position, isLocked, map]);

	return null; // Component này không hiển thị gì lên UI, chỉ xử lý logic
};
export default RecenterMap;
