import Lookup from '@/data/Lookup'
import React, { useContext, useState } from 'react'
import { Button } from '../ui/button'
import Colors from '@/data/Colors'
import { PayPalButtons } from '@paypal/react-paypal-js'
import { UserDetailContext } from '@/context/UserDetailContext'
import { useMutation } from 'convex/react'
import { api } from '@/convex/_generated/api'

const PricingModel = () => {

	const { userDetail, setUserDetail } = useContext(UserDetailContext)
	const [selectedOption, setSelectedOption] = useState()
	const UpdateToken = useMutation(api.users.UpdateToken)

	const onPaymentSuccess = async () => {
		const tokens = userDetail?.token + Number(selectedOption?.value)
		console.log(tokens)
		await UpdateToken({
			token: tokens,
			userId: userDetail?._id
		})
	}

	return (
		<div className='mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5'>
			{Lookup.PRICING_OPTIONS.map((pricing, index) => (
				<div key={index} className='border p-7 rounded-xl flex flex-col gap-3'>
					<h2 className='font-bold text-2xl'>{pricing.name}</h2>
					<h2 className='font-medium text-lg text-green-400'>{pricing.tokens} Tokens</h2>
					<p className='text-gray-400'>{pricing.desc}</p>

					<h2 className='font-bold text-4xl text-center mt-6'>${pricing.price}</h2>

					{/* <Button className='text-white overflow-hidden' style={{ backgroundColor: Colors.BLUE }}>Upgrade to {pricing.name}</Button> */}
					<PayPalButtons
					 	onClick={() => {setSelectedOption(pricing);console.log(pricing.value);}}
						disabled={!userDetail}
						onApprove={() => onPaymentSuccess()}
						onCancel={() => console.log('Payment cancelled!')}
						createOrder={(data, actions) => {
							return actions.order.create({
								purchase_units: [
									{
										amount: {
											value: pricing.price,
											currency_code: 'USD'
										}
									}
								]
							})
						}}
						style={{ layout: "horizontal" }}
					/>
				</div>
			))}
		</div>
	)
}

export default PricingModel
