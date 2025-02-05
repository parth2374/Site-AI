'use client'

import { HelpCircle, LogOut, Settings, User, Wallet } from 'lucide-react'
import React from 'react'
import { Button } from '../ui/button'
import { useRouter } from 'next/navigation'
import { useSidebar } from '../ui/sidebar';
import { UserButton } from '@clerk/nextjs'

const SideBarFooter = () => {

	const { toggleSidebar } = useSidebar()
	const router = useRouter()

	const options = [
		{
			name: 'About Us',
			icon: User,
			path: '/about'
		},
		{
			name: 'Help Center',
			icon: HelpCircle,
			path: '/contact'
		},
		{
			name: 'My Subscription',
			icon: Wallet,
			path: '/pricing'
		}
	]

	const onOptionClick = (option) => {
		router.push(option?.path)
	}

	return (
		<div className='p-2 mb-10' onClick={toggleSidebar}>
			{options.map((option, index) => (
				<Button onClick={() => onOptionClick(option)} variant='ghost' className="w-full flex justify-start my-3" key={index}>
					<option.icon />
					{option.name}
				</Button>
			))}
			<div className='text-center'>
				<UserButton className="self-center" />
			</div>
		</div>
	)
}

export default SideBarFooter
