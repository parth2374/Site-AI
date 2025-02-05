'use client'

import React from 'react'
import {
	Sidebar,
	SidebarContent,
	SidebarFooter,
	SidebarGroup,
	SidebarHeader,
} from "@/components/ui/sidebar"
import Image from 'next/image'
import { Button } from '../ui/button'
import { MessageCircleCode } from 'lucide-react'
import WorkspaceHistory from './WorkspaceHistory'
import SideBarFooter from './SideBarFooter'
import { useRouter } from 'next/navigation'

const AppSideBar = () => {

	const router = useRouter()

	return (
		<Sidebar>
			<SidebarHeader className='p-5'>
				<Image src={'/logo.webp'} alt='logo' width={50} height={50} className='rounded-full' />
				<Button onClick={() => router.push('/dashboard')} className='mt-5'><MessageCircleCode /> Start New Chat </Button>
			</SidebarHeader>
			<SidebarContent className='p-5'>
				<SidebarGroup>
					<WorkspaceHistory />
				</SidebarGroup>
				{/* <SidebarGroup /> */}
			</SidebarContent>
			<SidebarFooter>
				<SideBarFooter />
			</SidebarFooter>
		</Sidebar>
	)
}

export default AppSideBar
