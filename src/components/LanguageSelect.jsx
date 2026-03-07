import { useLanguage } from '../context/language/useLanguage.jsx';

const langs = [
	{ code: 'vi', name: 'Tiếng Việt', flag: '🇻🇳' },
	{ code: 'en', name: 'English', flag: '🇺🇸' },
	{ code: 'jp', name: '日本語', flag: '🇯🇵' },
	{ code: 'fr', name: 'Français', flag: '🇫🇷' },
];

const LanguageSelect = () => {
	const { lang, setLang, t } = useLanguage();

	return (
		<>
			<label
				className='block mb-2 text-lg text-orange-100 font-medium'
				htmlFor='lang'
			>
				{t('selectLanguage')}
			</label>
			<select
				id='lang'
				value={lang}
				onChange={(e) => setLang(e.target.value)}
				className='bg-white w-full cursor-pointer text-orange-600 px-4 py-3 rounded-xl font-semibold'
			>
				{' '}
				{langs.map((lang) => (
					<option key={lang.code} value={lang.code}>
						{lang.flag} {lang.name}
					</option>
				))}
			</select>
		</>
	);
};

export default LanguageSelect;
