import './styles.scss';

export const Header = () => {
	return (
		<header className='header-container'>
			<h1 className='header-title'>Coffee House</h1>
			<div className='header-divider'>
				<img src='/img/divider.png' alt='' />
			</div>
			<p className='header-description'>Um refúgio para amantes de café, aroma e aconchego em cada xícara.</p>
		</header>
	);
};
