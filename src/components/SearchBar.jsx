import { useEffect, useRef, useState } from 'react';
import { useMap } from 'react-leaflet';
import L from 'leaflet';
const SearchBar = ({ places, onSelectPlace }) => {
	const [query, setQuery] = useState('');
	const [results, setResults] = useState([]);
	const map = useMap(); // Lấy đối tượng map để điều khiển

	const handleSearch = (e) => {
		const value = e.target.value;
		setQuery(value);

		if (value.length > 1) {
			// Lọc các địa điểm từ danh sách có sẵn của bạn
			const filtered = places.filter((p) =>
				p.name.toLowerCase().includes(value.toLowerCase()),
			);
			setResults(filtered);
		} else {
			setResults([]);
		}
	};

	const goToPlace = (place) => {
		map.flyTo([place.lat, place.lng], 17, { duration: 1.5 });
		onSelectPlace(place); // Để mở BottomSheet lên
		setQuery('');
		setResults([]);
	};

	const ref = useRef(null);

	useEffect(() => {
		if (ref.current) {
			L.DomEvent.disableClickPropagation(ref.current);
			L.DomEvent.disableScrollPropagation(ref.current);
		}
	}, []);

	return (
		<div
			ref={ref}
			className='absolute top-4 left-4 right-4 z-40 max-w-md mx-auto'
		>
			<div className='bg-white rounded-2xl shadow-xl flex items-center border border-gray-100'>
				<span className=' mr-2 opacity-50 ps-4 py-3'>🔍</span>
				<input
					type='text'
					value={query}
					onChange={handleSearch}
					placeholder='Tìm địa điểm, món ăn...'
					className='flex-1 outline-none text-[14px] font-medium text-gray-700  pe-4 py-3'
				/>
				{query && (
					<button
						onClick={() => {
							setQuery('');
							setResults([]);
						}}
						className='text-gray-400 text-xs pe-4'
					>
						✖
					</button>
				)}
			</div>

			{/* KẾT QUẢ TÌM KIẾM (SUGGESTIONS) */}
			{results.length > 0 && (
				<div className='mt-2 bg-white rounded-2xl shadow-2xl overflow-hidden border border-gray-50'>
					{results.map((p) => (
						<div
							key={p.id}
							onClick={() => goToPlace(p)}
							className='px-4 py-3 hover:bg-orange-50 cursor-pointer flex items-center gap-3 border-b border-gray-50 last:border-none'
						>
							<span className='text-lg'>📍</span>
							<div>
								<p className='font-bold text-sm text-gray-800'>{p.name}</p>
								<p className='text-xs text-gray-400 truncate'>{p.desc}</p>
							</div>
						</div>
					))}
				</div>
			)}
		</div>
	);
};

export default SearchBar;
