import { Facebook, Instagram, Send } from 'lucide-react'

const Footer = () => {
	return (
		<footer className='bg-slate-900  text-white text-background py-12'>
			<div className='container mx-auto px-4'>
				<div className='flex flex-col px-10 md:flex-row items-center justify-between gap-6'>
					{/* Copyright */}
					<div className='text-center md:text-left'>
						<p className='font-heading font-semibold text-lg mb-1'>
							Ilmkon School
						</p>
						<p className='text-sm opacity-80'>© 2025 All rights reserved</p>
					</div>

					{/* Social Icons */}
					<div className='flex items-center gap-6'>
						<a
							href='https://facebook.com'
							target='_blank'
							rel='noopener noreferrer'
							className='w-10 h-10 rounded-full bg-background/10 hover:bg-secondary flex items-center justify-center transition-all hover:scale-110'
						>
							<Facebook className='h-5 w-5' />
						</a>
						<a
							href='https://instagram.com'
							target='_blank'
							rel='noopener noreferrer'
							className='w-10 h-10 rounded-full bg-background/10 hover:bg-secondary flex items-center justify-center transition-all hover:scale-110'
						>
							<Instagram className='h-5 w-5' />
						</a>
						<a
							href='https://telegram.org'
							target='_blank'
							rel='noopener noreferrer'
							className='w-10 h-10 rounded-full bg-background/10 hover:bg-secondary flex items-center justify-center transition-all hover:scale-110'
						>
							<Send className='h-5 w-5' />
						</a>
					</div>
				</div>
			</div>
		</footer>
	)
}

export default Footer
