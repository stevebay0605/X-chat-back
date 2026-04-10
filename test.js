const response = await fetch('http://localhost:3000/')

console.log((await((response).json())).response)