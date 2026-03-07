import { useMapEvents } from 'react-leaflet';

const MapClickHandler = ({ setSelectedPlace, setIsLocked }) => {
	useMapEvents({
		click: async (e) => {
			const { lat, lng } = e.latlng;
			// Gọi API lấy địa chỉ thực tế từ tọa độ (Reverse Geocoding)
			try {
				const response = await fetch(
					`https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${lat}&lon=${lng}`,
				);
				const data = await response.json();
				console.log('>>>>>>>>>>', data);
				// Cập nhật vào state để BottomSheet hiện lên
				setSelectedPlace({
					id: 'custom-point',
					name: data.name,
					address: data.display_name,
					lat,
					lng,
					content: '',
				});
			} catch (error) {
				console.error('Lỗi lấy địa chỉ:', error);
			}
		},
		// // Khi người dùng bắt đầu dùng tay kéo bản đồ
		dragstart: () => {
			setIsLocked(false); // Tự động mở khóa
			console.log('Đã mở khóa vì người dùng đang điều khiển bản đồ');
		},
		// // // Bạn cũng có thể thêm sự kiện zoom nếu muốn
		// zoomstart: () => {
		// 	setIsLocked(false);
		// 	console.log('Đã mở khóa vì người dùng đang điều khiển bản đồ');
		// },
	});
	return null;
};

export default MapClickHandler;
