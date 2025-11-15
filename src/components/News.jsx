import { FaCalendarAlt, FaComments, FaUser } from 'react-icons/fa'

function News() {
	return (
		<>
			<div className='bg-[#f8f8f8] py-15'>
				<div className='max-w-[1440px] mx-auto w-full'>
					<div>
						<div>
							<h2 className='text-[#1a3975] font-semibold text-center text-2xl'>
								Blogimiz
							</h2>
							<h3 className='font-semibold text-5xl mt-3 text-center'>
								So'nggi Yangiliklar
							</h3>
						</div>
						<div className='flex justify-center items-center gap-10'>
							<div className='w-[420px] h-[600px] mt-10 new' >
								<div>
									<img
										src='https://www.jizzakhps.uz/images/blog/something.jpg'
										className='w-[420px] rounded-[10px]'
										alt=''
									/>
								</div>
								<div className='flex justify-between items-center mt-10 mx-5'>
									<div className='flex gap-2 items-center'>
										<FaUser className='text-[#1a3975]' />
										<p className='text-[#999] uppercase font-semibold'>Admin</p>
									</div>
									<div className='flex gap-3 items-center'>
										<FaCalendarAlt className='text-[#1a3975]' />
										<p className='text-[#999] uppercase font-semibold'>
											OKT.5, 2023 YIL
										</p>
									</div>
									<div className='flex gap-3 items-center'>
										<FaComments className='text-[#1a3975]' />
										<p className='text-[#1a3975] uppercase font-semibold'>
											0 IZOH
										</p>
									</div>
								</div>
								<div className='mx-5'>
									<h2 className='text-2xl mt-5 font-semibold hover:text-[#1a3975]'>
										Talabalar uchun maktabda psixotrening
									</h2>
									<p className='text-[#999] mt-6 text-xl font-100 '>
										Jizzax shahridagi Prezident maktabining 6-sinf
										o‘quvchilariga e’tibor va xotirani yaxshilashga qaratilgan
										psixotrening o‘tkazildi.
									</p>
								</div>
							</div>
							<div className='w-[420px] h-[600px] mt-10 new'>
								<div>
									<img
										src='https://www.jizzakhps.uz/images/blog/french.jpg'
										className='w-[420px] rounded-[10px]'
										alt=''
									/>
								</div>
								<div className='flex justify-between items-center mt-10 mx-5'>
									<div className='flex gap-2 items-center'>
										<FaUser className='text-[#1a3975]' />
										<p className='text-[#999] uppercase font-semibold'>Admin</p>
									</div>
									<div className='flex gap-3 items-center'>
										<FaCalendarAlt className='text-[#1a3975]' />
										<p className='text-[#999] uppercase font-semibold'>
											OKT.24, 2023 YIL
										</p>
									</div>
									<div className='flex gap-3 items-center'>
										<FaComments className='text-[#1a3975]' />
										<p className='text-[#1a3975] uppercase font-semibold'>
											0 IZOH
										</p>
									</div>
								</div>
								<div className='mx-5'>
									<h2 className='text-2xl mt-5 font-semibold hover:text-[#1a3975]'>
										Fransiya delegatsiyasining maktabga tashrifi
									</h2>
									<p className='text-[#999] mt-6 text-xl font-100 '>
										Jizzax viloyati hokimi Soliyev Ergash Alibekovich
										boshchiligidagi Fransiya delegatsiyasi Jizzax shahridagi
										Prezident maktabiga tashrif buyurdi.
									</p>
								</div>
							</div>
							<div className='w-[420px] h-[600px] mt-10 new'>
								<div>
									<img
										src='https://www.jizzakhps.uz/images/blog/training.jpg'
										className='w-[420px] rounded-[10px]'
										alt=''
									/>
								</div>
								<div className='flex justify-between items-center mt-10 mx-5'>
									<div className='flex gap-2 items-center'>
										<FaUser className='text-[#1a3975]' />
										<p className='text-[#999] uppercase font-semibold'>
											Admin
										</p>
									</div>
									<div className='flex gap-3 items-center'>
										<FaCalendarAlt className='text-[#1a3975]' />
										<p className='text-[#999] uppercase font-semibold'>
											MAY.15, 2022 YIL
										</p>
									</div>
									<div className='flex gap-2 items-center'>
										<FaComments className='text-[#1a3975]' />
										<p className='text-[#1a3975] uppercase font-semibold'>
											0 IZOH
										</p>
									</div>
								</div>
								<div className='mx-5'>
									<h2 className='text-2xl mt-5 font-semibold hover:text-[#1a3975]'>
										O'qituvchilar uchun maktabda psixotrening
									</h2>
									<p className='text-[#999] mt-6 text-xl font-100 '>
										Jamoa tashkilotchiligini oshirish va ularning kayfiyatini
										ko‘tarish maqsadida maktab pedagogik jamoasi uchun “Bizning
										do‘stona jamoamiz”
									</p>
								</div>
							</div>
						</div>
					</div>
				</div>
			</div>
		</>
	)
}

export default News
