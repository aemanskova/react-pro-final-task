import './styles/normalize.css';
import './styles/styles.css';
import { Outlet, useLocation } from 'react-router-dom';
import { Header } from '../widgets/Header';
import { Sort } from '@features/products';
import { Footer } from '../widgets/Footer';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { ModalContainer } from '@shared/ui/Modal';

export const App = () => {
	const { pathname } = useLocation();
	const isHomePage = pathname === '/';

	return (
		<>
			<ModalContainer />
			<Header />
			<main className='main'>
				<div className='container content'>
					{isHomePage && <Sort />}
					<Outlet />
				</div>
			</main>
			<ToastContainer
				position='top-right'
				autoClose={5000}
				hideProgressBar={false}
				pauseOnHover
				theme='colored'
			/>
			<Footer />
		</>
	);
};
