import React from 'react'

export const PreferencesForm = ({ preferences, onInputChange, onSubmit }) => (
	<form onSubmit={onSubmit} className='space-y-4'>
		<p className='text-gray-600 mb-4 text-sm'>
			Opowiedz mi o swoich preferencjach, a znajdę dla Ciebie idealny posiłek!
		</p>

		<div>
			<label className='block text-sm font-medium text-gray-700 mb-1'>Rodzaj diety:</label>
			<select
				name='diet'
				value={preferences.diet}
				onChange={onInputChange}
				className='w-full border border-gray-300 rounded-md p-2 focus:ring-green-500 focus:border-green-500'>
				<option value='standard'>Standardowa</option>
				<option value='vegetarian'>Wegetariańska</option>
				<option value='vegan'>Wegańska</option>
				<option value='keto'>Keto</option>
			</select>
		</div>

		<div>
			<label className='block text-sm font-medium text-gray-700 mb-1'>Alergie i wykluczenia:</label>
			<input
				type='text'
				name='allergies'
				value={preferences.allergies}
				onChange={onInputChange}
				placeholder='np. gluten, orzechy'
				className='w-full border border-gray-300 rounded-md p-2 focus:ring-green-500 focus:border-green-500'
			/>
		</div>

		<button
			type='submit'
			className='w-full bg-green-500 hover:bg-green-600 text-white font-bold py-2 px-4 rounded-md transition duration-300'>
			Znajdź posiłek
		</button>
	</form>
)
