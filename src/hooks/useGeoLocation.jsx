import { useEffect, useState } from 'react';

export default function useGeoLocation() {
	const [position, setPosition] = useState(null);

	useEffect(() => {
		if (!navigator.geolocation) return;

		const watchId = navigator.geolocation.watchPosition(
			(pos) => {
				setPosition({
					lat: pos.coords.latitude,
					lng: pos.coords.longitude,
				});
			},
			(err) => console.error(err),
			{ enableHighAccuracy: true },
		);

		return () => navigator.geolocation.clearWatch(watchId);
	}, []);

	return position;
}
