'use client'

import Header from '@/components/custom/Header'
import PricingModel from '@/components/custom/PricingModel'
import { UserDetailContext } from '@/context/UserDetailContext'
import Colors from '@/data/Colors'
import Lookup from '@/data/Lookup'
import React, { useContext } from 'react'

const Pricing = () => {

	const { userDetail, setUserDetail } = useContext(UserDetailContext)

	return (
		<div className='w-full'>
			<Header />
			<div className='mt-1 flex flex-col items-center p-10 md:px-32 lg:px-48'>
				<h2 className='font-bold text-5xl'>Pricing</h2>
				<p className='text-gray-400 max-w-xl text-center mt-4'>{Lookup.PRICING_DESC}</p>

				<div className='p-5 border rounded-xl w-full flex mt-7 items-center justify-between' style={{ backgroundColor: Colors.BACKGROUND }}>
					<h2 className='text-lg'><span className='font-bold'>{userDetail?.token}</span> tokens left</h2>
					<div className=''>
						<h2 className='font-medium'>Need more tokens?</h2>
						<p>Upgrade your plan below</p>
					</div>
				</div>
				<PricingModel />
			</div>
		</div>
	)
}

export default Pricing
