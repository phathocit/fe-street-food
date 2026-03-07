import { Link, Outlet } from 'react-router-dom';

const Layout = () => {
	return (
		<div className='h-screen flex flex-col'>
			<header className='h-[50px] flex items-center bg-orange-500 text-white'>
				<div className='container mx-auto'>
					<div className='flex items-center justify-between'>
						<h1 className='text-2xl font-bold flex-1'>Street Food</h1>
						<div className='flex justify-start flex-1'>
							<nav>
								<ul className='flex gap-10 text-xl font-semibold'>
									<li>
										<Link to='/'>Trang chủ</Link>
									</li>
									<li>
										<Link to='/map'>Bản đồ</Link>
									</li>
								</ul>
							</nav>
						</div>
					</div>
				</div>
			</header>
			<main className='flex-1'>
				<div className='container mx-auto h-[calc(100vh-100px)] w-full '>
					<Outlet />
				</div>
			</main>
			<footer className='h-[50px] flex items-center bg-orange-500 text-white'>
				<div className='container mx-auto'>
					<p className='text-center'>
						© 2026 Street Food. All rights reserved.
					</p>
				</div>
			</footer>
		</div>
	);
};

export default Layout;
