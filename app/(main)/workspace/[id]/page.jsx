// import ChatView from '@/components/custom/ChatView'
// import CodeView from '@/components/custom/CodeView'
// import Header from '@/components/custom/Header'
// import React from 'react'

// function Workspace() {
// 	return (
// 		<>
// 			<div className='w-full'>
// 				<Header />
// 			</div>

// 			<div className='p-3 pr-5 mt-3'>
// 				<div className='grid grid-cols-1 md:grid-cols-3 gap-10'>
// 					<ChatView />
// 					<div className='col-span-2'>
// 						<CodeView />
// 					</div>
// 				</div>
// 			</div>
// 		</>
// 	)
// }

// export default Workspace



import ChatView from '@/components/custom/ChatView'
import CodeView from '@/components/custom/CodeView'
import Header from '@/components/custom/Header'
import React from 'react'

function Workspace() {
	return (
		<div className="flex flex-col h-screen">
			{/* Keep Header separate from the grid */}
			<header className="w-full">
				<Header />
			</header>

			{/* Main Content Area */}
			<main className="flex-1 p-3 pr-5 mt-3">
				<div className="grid grid-cols-1 md:grid-cols-3 gap-10">
					<ChatView />
					<div className="col-span-2">
						<CodeView />
					</div>
				</div>
			</main>
		</div>
	)
}

export default Workspace
