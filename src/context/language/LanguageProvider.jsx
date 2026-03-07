import { useState } from 'react';
import { LanguageContext } from './LanguageContext';
import { translations } from '../../i18n/translations';

const LanguageProvider = ({ children }) => {
	const browserLang = navigator.language ? navigator.language : 'en';

	const [lang, setLang] = useState(browserLang);

	const t = (key) => {
		return translations[lang][key] || key;
	};

	return (
		<LanguageContext.Provider value={{ lang, setLang, t }}>
			{children}
		</LanguageContext.Provider>
	);
};

export default LanguageProvider;
