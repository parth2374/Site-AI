'use client'

import Image from 'next/image'
import React, { useContext, useEffect, useState } from 'react'
import { Button } from '../ui/button'
import Colors from '@/data/Colors'
import { UserButton, useUser } from '@clerk/nextjs'
import { useMutation } from 'convex/react'
import uuid4 from 'uuid4'
import { api } from '@/convex/_generated/api'
import { Download, MenuIcon, Rocket } from 'lucide-react'
import { ActionContext } from '@/context/ActionContext'
import { useSidebar } from '../ui/sidebar'

const Header = () => {

	const { isLoaded, isSignedIn, user } = useUser()
	const CreateUser = useMutation(api.users.CreateUser);
	const [userDetail, setUserDetail] = useState()
	const { action, setAction } = useContext(ActionContext)
	const { toggleSidebar } = useSidebar()

	const onActionBtn = (action) => {
		setAction({
			actionType: action,
			timeStamp: Date.now()
		})
	}

	useEffect(() => {
		// Define the async function inside the effect
		const runEffect = async () => {
			if (!isLoaded) {
				return;
			}

			if (isSignedIn) {
				console.log(user);
				await CreateUser({
					name: user?.fullName ? user?.fullName : null,
					email: user?.primaryEmailAddress?.emailAddress,
					picture: user?.imageUrl,
					uid: uuid4()
				});

				if (typeof window !== undefined) {
					localStorage.setItem('user', JSON.stringify(user))
				}

				setUserDetail(user);
			}
		};

		// Call the async function immediately
		runEffect();
	}, [isLoaded, isSignedIn, user]);

	return (
		<div className='p-4 flex justify-between items-center'>
			<Image src={'/logo.webp'} alt='Logo' width={50} height={50} className='rounded-full' />
			<div className='flex gap-5 justify-center items-center'>
				<Button variant="ghost" onClick={() => onActionBtn('export')}><Download /> Export</Button>
				<Button onClick={() => onActionBtn('deploy')} style={{ backgroundColor: Colors.BLUE }} className="text-white"><Rocket /> Deploy</Button>
				<div className='hidden md:block lg:block'><UserButton /></div>
				<div className='cursor-pointer'><MenuIcon onClick={toggleSidebar} /></div>
			</div>
		</div>
	)
}

export default Header
