function About() {
	return (
		<>
			<div className='bg-[#f8f8f8f] py-10'>
				<div className='max-w-[1440px] w-full mx-auto'>
					<div className='flex gap-10 justify-center '>
						<div data-aos="fade-right">
							<img
								className='h-[500px] w-[px] rounded-[10px] mt-[5px]'
								src='https://www.jizzakhps.uz/images/about.webp'
								alt=''
							/>
						</div>
						<div className='mt-15'>
							<h2 className='text-[#1a3975] font-semibold text-2xl'>
								O'rganish
							</h2>
							<h2 className='font-bold text-[40px] w-[500px]'>
								Ilmkon Schoolda Kembrij O'quv Dasturini O'rganishning
								Afzalliklari{' '}
							</h2>
							<div className='card'>
								<div className='flex mt-5  hover:bg-[#1a3975] gap-3 o  shadow-sm   justify-center items-center p-8' data-aos="fade-left">
									<div >
										<img
											src='https://img.icons8.com/ios/80/000000/athlete.png'
											alt=''
											className=''
										/>
										<img
											src='https://www.jizzakhps.uz/images/ism/athlete.png'
											alt=''
											className='hidden show'
										/>
									</div>
									<div >
										<h2 className='font-bold text-xl'>
											Mutaxassis bilan o'rganing
										</h2>
										<p className=' text-xl p   w-[500px]'>
											O'quv dasturi o'zining qat'iy akademik standartlari va
											individual ta'lim, tanqidiy fikrlash va muammolarni hal
											qilish qobiliyatlariga urg'u berish bilan mashhur.
										</p>
									</div>
								</div>
								<div className='flex  mt-5 hover:bg-[#1a3975] gap-3 o  shadow-sm   justify-center items-center p-8' data-aos="fade-left">
									<div>
										<img
											src='https://img.icons8.com/dotty/80/000000/storytelling.png'
											alt=''
											className=''
										/>
										<img
											src='https://www.jizzakhps.uz/images/ism/storytelling.png'
											alt=''
											className='hidden show'
										/>
									</div>
									<div>
										<h2 className='font-bold text-xl'>Kurslar</h2>
										<p className=' text-xl p   w-[500px]'>
											O'quv dasturi to'rt bosqichdan iborat: Kembrij
											boshlang'ich, Kembrij quyi o'rta, Cambridge IGCSE va
											Cambridge International AS & A Levels.
										</p>
									</div>
								</div>

								<div className='flex mt-5 hover:bg-[#1a3975] gap-3 o  shadow-sm   justify-center items-center p-8' data-aos="fade-left">
									<div>
										<img
											src='https://img.icons8.com/ios/80/000000/diploma.png'
											alt=''
											className=''
										/>
										<img
											src='https://www.jizzakhps.uz/images/ism/diploma.png'
											alt=''
											className='hidden show'
										/>
									</div>
									<div>
										<h2 className='font-bold text-xl'>
											Mutaxassis bilan o'rganing
										</h2>
										<p className=' text-xl p   w-[500px]'>
											O'quv dasturi o'zining qat'iy akademik standartlari va
											individual ta'lim, tanqidiy fikrlash va muammolarni hal
											qilish qobiliyatlariga urg'u berish bilan mashhur.
										</p>
									</div>
								</div>
							</div>
						</div>
					</div>
				</div>
			</div>
		</>
	)
}

export default About
