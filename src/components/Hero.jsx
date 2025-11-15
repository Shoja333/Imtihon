import AOS from 'aos'
import { useEffect } from 'react'
import 'aos/dist/aos.css'; // Import AOS CSS


function Hero() {
	useEffect(() => {
		AOS.init({
			duration: 1000, // Optional: Set a default animation duration
			// Add other global AOS settings here
		})
	}, [])
	return (
		<>
			<div className='bg-[#FFFFFF] img h-175'>
				<div className='max-w-[1440px] w-full mx-auto'>
					<div>
						<div>
							<div className='flex justify-between items-center py-5'>
								<div className='flex gap-1 items-center '>
									<img
										src='https://www.jizzakhps.uz/images/blog/blue.svg'
										width={70}
										alt=''
									/>
									<div className=' hover:text-[]'>
										<h2 className='text-[#1a3975] font-bold hover:text-[#1a3975] text-5xl'>
											Ilmkon
										</h2>
										<span className='text-[#1a3975] font-bold  hover:text-[]'>
											School
										</span>
									</div>
								</div>
								<div>
									<ul className='flex gap-3'>
										<li>
											<button class='w-10 h-10 flex items-center justify-center relative overflow-hidden rounded-full bg-white shadow-md shadow-gray-200 group transition-all duration-300'>
												<svg
													class='relative z-10 fill-gray-900 transition-all duration-300 group-hover:fill-white'
													xmlns='http://www.w3.org/2000/svg'
													width='28'
													height='28'
													viewBox='0 0 72 72'
													fill='none'
												>
													<path
														d='M46.4927 38.6403L47.7973 30.3588H39.7611V24.9759C39.7611 22.7114 40.883 20.4987 44.4706 20.4987H48.1756V13.4465C46.018 13.1028 43.8378 12.9168 41.6527 12.8901C35.0385 12.8901 30.7204 16.8626 30.7204 24.0442V30.3588H23.3887V38.6403H30.7204V58.671H39.7611V38.6403H46.4927Z'
														fill=''
													/>
												</svg>
												<div class='absolute top-full left-0 w-full h-full rounded-full bg-blue-500 z-0 transition-all duration-500 group-hover:top-0'></div>
											</button>
										</li>
										<li>
											<button class='w-10 h-10 flex relative overflow-hidden items-center justify-center rounded-full bg-white shadow-md shadow-gray-200 group transition-all duration-300 z-0'>
												<svg
													class='fill-gray-900 relative z-10 transition-all duration-300 group-hover:fill-white'
													xmlns='http://www.w3.org/2000/svg'
													width='30'
													height='30'
													viewBox='0 0 72 72'
													fill='none'
												>
													<path
														fill-rule='evenodd'
														clip-rule='evenodd'
														d='M61.03 36.015C61.03 49.8304 49.8304 61.03 36.015 61.03C22.1996 61.03 11 49.8304 11 36.015C11 22.1996 22.1996 11 36.015 11C49.8304 11 61.03 22.1996 61.03 36.015ZM38.4121 28.3392C34.1147 30.1955 21.7235 35.4671 21.7235 35.4671C18.7869 36.6551 20.5058 37.7688 20.5058 37.7688C20.5058 37.7688 23.0127 38.6599 25.1615 39.328C27.3103 39.9963 28.4563 39.2538 28.4563 39.2538C28.4563 39.2538 33.47 35.8384 38.5554 32.2002C42.1366 29.6757 41.2772 31.7547 40.4176 32.6457C38.5554 34.5762 35.4755 37.6204 32.897 40.0706C31.751 41.1101 32.324 42.001 32.8254 42.4465C34.2836 43.7256 37.718 46.0518 39.2773 47.1079C39.7093 47.4005 39.9974 47.5956 40.0596 47.6439C40.4176 47.941 42.4232 49.2774 43.6408 48.9804C44.8584 48.6834 45.0017 46.9757 45.0017 46.9757C45.0017 46.9757 45.9328 40.8873 46.7923 35.3186C46.9515 34.2252 47.1107 33.1548 47.2592 32.1567C47.645 29.5623 47.9582 27.4565 48.0099 26.7058C48.2248 24.1814 45.6463 25.2208 45.6463 25.2208C45.6463 25.2208 40.0596 27.5968 38.4121 28.3392Z'
														fill=''
													/>
												</svg>
												<div class='absolute top-full left-0 w-full h-full rounded-full bg-blue-400 z-0 transition-all duration-500 group-hover:top-0'></div>
											</button>
										</li>
										<li>
											<button class='w-10 h-10 flex items-center relative overflow-hidden justify-center rounded-full bg-white shadow-md shadow-gray-200 group transition-all duration-300'>
												<svg
													class='fill-gray-900 relative z-10 transition-all duration-300 group-hover:fill-white'
													xmlns='http://www.w3.org/2000/svg'
													width='30'
													height='30'
													viewBox='0 0 72 72'
													fill='none'
												>
													<path
														d='M61.1026 23.7185C60.5048 21.471 58.7363 19.6981 56.4863 19.0904C52.4181 18 36.0951 18 36.0951 18C36.0951 18 19.7805 18 15.7039 19.0904C13.4622 19.6897 11.6937 21.4627 11.0876 23.7185C10 27.7971 10 36.3124 10 36.3124C10 36.3124 10 44.8276 11.0876 48.9063C11.6854 51.1537 13.4539 52.9267 15.7039 53.5343C19.7805 54.6247 36.0951 54.6247 36.0951 54.6247C36.0951 54.6247 52.4181 54.6247 56.4863 53.5343C58.728 52.935 60.4965 51.162 61.1026 48.9063C62.1902 44.8276 62.1902 36.3124 62.1902 36.3124C62.1902 36.3124 62.1902 27.7971 61.1026 23.7185Z'
														fill=''
													/>
													<path
														class='fill-white transition-all duration-300 group-hover:fill-[#FF3000]'
														d='M30.8811 44.1617L44.4392 36.3124L30.8811 28.463V44.1617Z'
														fill='white'
													/>
												</svg>
												<div class='absolute top-full left-0 w-full h-full rounded-full bg-[#FF3000] z-0 transition-all duration-500 group-hover:top-0'></div>
											</button>
										</li>
									</ul>
								</div>
							</div>
							<nav className='sticky'>
								<div className='flex justify-between items-center bg'>
									<ul className='flex gap-5 py-10 mx-5 text-white font-bold '>
										<li>
											<a href='#' className='hover:text-[#1a3975]'>
												Uy
											</a>
										</li>
										<li>
											<a href='#' className='hover:text-[#1a3975]'>
												Barcha Kurslar
											</a>
										</li>
										<li>
											<a href='#' className='hover:text-[#1a3975]'>
												Haqida
											</a>
										</li>
										<li>
											<a href='#' className='hover:text-[#1a3975]'>
												Jamoa
											</a>
										</li>
										<li>
											<a href='#' className='hover:text-[#1a3975]'>
												Jurnal
											</a>
										</li>
										<li>
											<a href='#' className='hover:text-[#1a3975]'>
												Bitiruvchilar
											</a>
										</li>
									</ul>
									<button className='bg-[#1a3975] h-full w-10 button text-white font-bold items-center justify-center flex py-[39px] px-[70px]'>
										Aloqa
									</button>
								</div>
							</nav>
						</div>
						<div
							data-aos='fade-down'
							className='back  flex gap-5 flex-col my-15 w-150'
						>
							<h2 className='text-white font-semibold text-xl'>
								ILMKSON SCHOOLGA XUSH KELIBSIZ
							</h2>
							<h2 className='text-white font-bold  text-5xl'>
								O'zbekiston Kelajagi
							</h2>
							<p className='text-white font-semibold'>
								Zamonaviy infratuzilma va jihozlar bilan ta'minlangan, ta'lim
								olish uchun qulay muhitni ta'minlovchi muassasa
							</p>
							<div className='flex gap-2 items-center '>
								<button className='text-[#FFFFFF] font-bold bg-[#1a3975] px-10 py-4 rounded-sm'>
									Biz haqimizda
								</button>
								<button className='text-[#1a3975] font-bold bg-[#FFFFFF] px-10 py-4 rounded-sm'>
									Bizning jamoamiz
								</button>
							</div>
						</div>
					</div>
				</div>
			</div>
		</>
	)
}

export default Hero
