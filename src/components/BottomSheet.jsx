import { motion, useAnimation } from 'framer-motion';
import { useEffect, useState } from 'react';

const SNAP_POINTS = {
	collapsed: 100,
	half: 260,
	full: window.innerHeight * 0.6, // 60vh tính ra pixel để mượt hơn
};

const BottomSheet = ({ place }) => {
	const [state, setState] = useState('collapsed');
	const controls = useAnimation();

	const handleDirections = () => {
		if (!place) return;

		// Tọa độ điểm đến
		const { lat, lng } = place;

		// Tạo URL theo chuẩn Google Maps (hoạt động trên cả trình duyệt và app)
		const url = `https://www.google.com/maps/dir/?api=1&destination=${lat},${lng}&travelmode=driving`;

		// Mở tab mới hoặc mở app bản đồ trên điện thoại
		window.open(url, '_blank');
	};

	// Cập nhật hoạt ảnh khi state thay đổi
	useEffect(() => {
		controls.start({ height: SNAP_POINTS[state] });
	}, [state, controls]);

	const handleDragEnd = (event, info) => {
		const { offset, velocity } = info;

		// Nếu vuốt xuống nhanh hoặc sâu
		if (offset.y > 50 || velocity.y > 200) {
			if (state === 'full') setState('half');
			else setState('collapsed');
		}
		// Nếu vuốt lên nhanh hoặc sâu
		else if (offset.y < -50 || velocity.y < -200) {
			if (state === 'collapsed') setState('half');
			else setState('full');
		}
	};

	const MotionDiv = motion.div;

	return (
		<MotionDiv
			className='absolute left-0 right-0 bottom-0 z-50 bg-white rounded-t-2xl shadow-[0_-10px_40px_rgba(0,0,0,0.1)] overflow-hidden'
			initial={{ height: SNAP_POINTS.collapsed }}
			animate={controls}
			transition={{ type: 'spring', stiffness: 400, damping: 40 }}
			drag='y'
			dragConstraints={{ top: 0, bottom: 0 }} // Giữ vị trí đáy cố định
			dragElastic={0.05}
			onDragEnd={handleDragEnd}
		>
			{/* THANH KÉO (HANDLE) - Tăng diện tích chạm để dễ kéo */}
			<div className='w-full py-4 cursor-grab active:cursor-grabbing'>
				<div className='w-12 h-1.5 bg-gray-300 rounded-full mx-auto' />
			</div>

			{/* NỘI DUNG */}
			<div className='px-6 pb-10 h-full overflow-y-auto select-none'>
				<h3 className='font-bold text-2xl text-gray-800'>
					{place?.name || 'Địa điểm ẩm thực'}
				</h3>

				<p className='text-base text-gray-500 mt-2 leading-relaxed'>
					{place?.address || ''}
				</p>

				<p className='text-base text-gray-500 mt-2 leading-relaxed'>
					{place?.content ||
						'Khám phá hương vị đặc trưng và câu chuyện văn hóa tại địa điểm này.'}
				</p>

				{/* BUTTON GROUP */}
				<div onClick={handleDirections} className='flex gap-3 mt-6'>
					<button className='flex-1 bg-orange-500 hover:bg-orange-600 active:scale-95 transition-all text-white font-semibold py-3 rounded-2xl shadow-lg shadow-orange-200'>
						Chỉ đường
					</button>
					{/* <button className='flex-1 border-2 border-gray-100 hover:bg-gray-50 active:scale-95 transition-all py-3 rounded-2xl font-semibold text-gray-700'>
						Nghe thuyết minh
					</button> */}
				</div>

				{/* Khoảng đệm để nội dung không bị che khi ở chế độ full */}
				<div className='h-20' />
			</div>
		</MotionDiv>
	);
};

export default BottomSheet;
