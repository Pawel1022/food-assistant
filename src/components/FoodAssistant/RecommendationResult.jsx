import React from 'react'

export const RecommendationResult = ({ recommendation, onReset }) => (
	<div className='border border-gray-200 bg-gray-50 p-6 rounded-lg text-center shadow-sm'>
		<h3 className='text-xl font-semibold text-gray-800 mb-4'>Znaleźliśmy coś dla Ciebie!</h3>
		<div className='text-6xl mb-4'>{recommendation.image}</div>
		<h4 className='text-lg font-bold text-gray-900'>{recommendation.name}</h4>
		<p className='text-gray-600 mt-2 mb-6'>{recommendation.description}</p>
		<button
			onClick={onReset}
			className='bg-blue-500 hover:bg-blue-600 text-white font-bold py-2 px-6 rounded-md transition duration-300'>
			Zacznij od nowa
		</button>
	</div>
)
