
import './App.css'
import { Suspense } from 'react'
import Countries from './components/Countries/Countries'
const countriesPromises = fetch('https://openapi.programming-hero.com/api/all')
.then(res => res.json())
function App() {    
  return (
    <>
    <Suspense fallback={<p>nadir vai Loading...</p>}>
      <Countries countriesPromises={countriesPromises}></Countries>
    </Suspense>
    </>
  )
}


export default App
