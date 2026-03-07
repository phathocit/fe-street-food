import { useState, useEffect, useRef } from 'react';
import { calculateDistance } from '../utils/calDistance';

const useWatchLocation = (stalls, radius = 20) => {
	// radius mặc định 20 mét
	const [currentPos, setCurrentPos] = useState(null);
	const visitedStalls = useRef(new Set()); // Lưu các gian hàng đã alert để tránh alert liên tục

	useEffect(() => {
		if (!navigator.geolocation) return;

		const watchId = navigator.geolocation.watchPosition(
			(position) => {
				const { latitude: lat, longitude: lng } = position.coords;
				const newPos = { lat, lng };
				setCurrentPos(newPos);

				// Kiểm tra va chạm với từng gian hàng
				stalls.forEach((stall) => {
					const distance = calculateDistance(lat, lng, stall.lat, stall.lng);

					if (distance <= radius) {
						if (!visitedStalls.current.has(stall.id)) {
							alert(`Bạn đã ghé thăm gian hàng: ${stall.name}`);
							visitedStalls.current.add(stall.id); // Đánh dấu đã alert
						}
					} else {
						// Nếu đi ra khỏi bán kính, có thể xóa khỏi Set để lần sau quay lại vẫn alert
						visitedStalls.current.delete(stall.id);
					}
				});
			},
			(error) => console.error(error),
			{
				enableHighAccuracy: true,
				distanceFilter: 5, // Chỉ cập nhật nếu di chuyển ít nhất 5 mét
				maximumAge: 0,
			},
		);

		return () => navigator.geolocation.clearWatch(watchId);
	}, [stalls, radius]);

	return currentPos;
};

export default useWatchLocation;
