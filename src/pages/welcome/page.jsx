import { MapPin } from 'lucide-react';
import LanguageSelect from '../../components/LanguageSelect.jsx';
import { useLanguage } from '../../context/language/useLanguage.jsx';
import { Link } from 'react-router-dom';

const WelcomePage = () => {
	const { t } = useLanguage();

	return (
		<div className='h-screen bg-orange-600 flex flex-col items-center justify-center p-8 text-white'>
			<div className='w-24 h-24 bg-white rounded-3xl flex items-center justify-center mb-8 shadow-2xl animate-bounce'>
				<MapPin className='text-orange-600 w-12 h-12' />
			</div>

			<h1 className='text-4xl font-extrabold mb-4 text-center'>
				{t('titleLine1')}
				<br />
				{t('titleLine2')}
			</h1>

			<p className='text-orange-100 text-lg text-center mb-10 max-w-xs'>
				{t('welcome')}
			</p>

			{/* SELECT LANGUAGE */}
			<div className='mb-12 w-full max-w-xs'>
				<LanguageSelect />
			</div>

			<Link
				to='map'
				className='w-full max-w-xs bg-white text-orange-600 py-4 rounded-2xl text-xl font-bold shadow-xl text-center hover:scale-95 transition-all duration-300'
			>
				{t('start')}
			</Link>

			<p className='mt-8 text-xs text-orange-200 opacity-60'>
				Version 1.1 - Đồ án du lịch thông minh
			</p>
		</div>
	);
};

export default WelcomePage;
