import React, { useState } from 'react'
import { PreferencesForm } from './PreferencesForm'
import { LoadingScreen } from './LoadingScreen'
import { RecommendationResult } from './RecommendationResult'

export const FoodAssistant = () => {
	const [step, setStep] = useState(1)
	const [preferences, setPreferences] = useState({
		diet: 'standard',
		allergies: '',
	})
	const [recommendation, setRecommendation] = useState(null)
	const [error, setError] = useState(null)

	const handleInputChange = event => {
		const { name, value } = event.target
		setPreferences(prev => ({ ...prev, [name]: value }))
	}

	const handleSubmit = async event => {
		event.preventDefault()
		setStep(2)
		setError(null)

		try {
			const response = await fetch('http://localhost:5000/api/recommend', {
				method: 'POST',
				headers: {
					'Content-Type': 'application/json',
				},
				body: JSON.stringify(preferences),
			})

			if (!response.ok) {
				throw new Error('Problem z odpowiedzią serwera')
			}

			const data = await response.json()
			setRecommendation(data)
			setStep(3)
		} catch (err) {
			console.error(err)
			setError('Nie udało się połączyć z asystentem. Upewnij się, że backend działa!')
			setStep(1)
		}
	}

	const handleReset = () => {
		setStep(1)
		setPreferences({ diet: 'standard', allergies: '' })
		setRecommendation(null)
		setError(null)
	}

	return (
		<div className='max-w-md mx-auto mt-12 bg-white p-8 rounded-xl shadow-lg border border-gray-100'>
			<h2 className='text-2xl font-bold text-center text-gray-800 mb-6'>🍽️ Food AI Assistant</h2>

			{error && (
				<div className='mb-4 p-3 bg-red-100 border border-red-400 text-red-700 rounded text-sm text-center'>
					{error}
				</div>
			)}

			{step === 1 && (
				<PreferencesForm preferences={preferences} onInputChange={handleInputChange} onSubmit={handleSubmit} />
			)}
			{step === 2 && <LoadingScreen />}
			{step === 3 && recommendation && <RecommendationResult recommendation={recommendation} onReset={handleReset} />}
		</div>
	)
}
