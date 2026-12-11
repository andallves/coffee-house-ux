import './styles.scss';

export const Footer = () => {
	return (
		<footer className='footer'>
			<span>&copy; {new Date().getFullYear()} Andre Alves. Todos os direitos reservados.</span>
		</footer>
	);
};
