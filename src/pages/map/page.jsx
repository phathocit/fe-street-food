import React from 'react';
import MapView from '../../components/MapView';
import InfoStall from '../../components/InfoStall';
import Actions from '../../components/Actions';

const Map = () => {
	return (
		<div className='h-full w-full py-10 flex gap-10'>
			<div className='w-3/4 h-full rounded-2xl overflow-hidden shadow-2xl'>
				<MapView />
			</div>
			<div className='w-1/4 h-full rounded-2xl overflow-hidden shadow-2xl'>
				<div className='h-full w-full flex flex-col '>
					<Actions />
					<span className='border-t border-orange-200 w-[90%] mx-auto my-3'></span>
					<InfoStall />
				</div>
			</div>
		</div>
	);
};

export default Map;
