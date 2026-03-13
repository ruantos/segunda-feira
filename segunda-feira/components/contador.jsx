'use client'

import { useState } from "react";

function randomNumber(){
	return Math.floor(Math.random() * 100) + 1;
}

function Contador(){
	const [value, setValue] = useState('- -');

	return (
			<>
					<button className='bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 border border-blue-700 rounded mb-5'
									onClick={() => {
											setValue(randomNumber())
									}}
									>
											Gerar novo número</button>
					<p>{value}</p>
			</>
	)
}

export default Contador;