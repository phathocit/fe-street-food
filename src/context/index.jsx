import LanguageProvider from './language/LanguageProvider';
export const AppProviders = ({ children }) => {
	return <LanguageProvider>{children}</LanguageProvider>;
};
