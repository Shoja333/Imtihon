import { IoIosSend } from "react-icons/io";

function Contact() {
	return (
		<>
			<div className='bg-slate-900 py-10'>
				<div className='mx-auto max-w-[1440px] w-full'>
					<div className='flex justify-center items-center gap-10'>
						<div>
							<h2 className='text-white font-semibold text-3xl w-200'>
								Axborot byulleteni - Kuzatib turing va so'nggi yangilanishlarni
								oling
							</h2>
							<p className='text-white font-normal mt-5'>Olisda, tog'lar so'zi ortida</p>
						</div>
						<div className='relative'>
							<input type="email" className='w-[570px]  bg-[#FFFFFF] h-10 flex items-center  px-5' placeholder='Elektron pochta manzilini kiriting' />
							<IoIosSend  className='absolute right-5 top-3 text-xl text-[#1a3975]' />
						</div>
					</div>
				</div>
			</div>
		</>
	)
}

export default Contact
