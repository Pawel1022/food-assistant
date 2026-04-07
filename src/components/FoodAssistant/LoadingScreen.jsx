import React from 'react'

export const LoadingScreen = () => (
	<div className='text-center py-8 text-gray-600'>
		<p className='text-lg mb-4 font-medium'>Asystent analizuje Twoje preferecje...</p>
		<div className='animate-spin text-4xl inline-block'>⏳</div>
	</div>
)
