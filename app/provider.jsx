'use client'

import React, { useEffect, useState } from 'react'
import { ThemeProvider as NextThemesProvider } from "next-themes"
import { MessagesContext } from '@/context/MessagesContext'
import { UserDetailContext } from '@/context/UserDetailContext'
import { useConvex } from 'convex/react'
import { api } from '@/convex/_generated/api'
import { PayPalScriptProvider } from "@paypal/react-paypal-js";
import { ActionContext } from '@/context/ActionContext'
import { useRouter } from 'next/navigation'

const Provider = ({ children }) => {

	const [messages, setMessages] = useState();
	const [userDetail, setUserDetail] = useState();
	const [action, setAction] = useState();
	const convex = useConvex()
	const router = useRouter()

	useEffect(() => {
		isAuthenticated()
	}, [])

	const isAuthenticated = async () => {
		if (typeof window !== undefined) {
			const user = JSON.parse(localStorage.getItem('user'))
			if (!user) {
				router.push('/')
				return;
			}
			const result = await convex.query(api.users.GetUser, {
				email: user?.primaryEmailAddress?.emailAddress
			})
			setUserDetail(result)
			// console.log(`This is the result from provider.jsx ${result}`)
		}
	}

	return (
		<div>
			<PayPalScriptProvider options={{ clientId: process.env.NEXT_PUBLIC_PAYPAL_CLIENT_ID }}>
				<UserDetailContext.Provider value={{ userDetail, setUserDetail }}>
					<MessagesContext.Provider value={{ messages, setMessages }}>
						<ActionContext.Provider value={{ action, setAction }}>
							<NextThemesProvider
								attribute="class"
								defaultTheme="dark"
								enableSystem
								disableTransitionOnChange
							>
								{children}
							</NextThemesProvider>
						</ActionContext.Provider>
					</MessagesContext.Provider>
				</UserDetailContext.Provider>
			</PayPalScriptProvider>
		</div>
	)
}

export default Provider
