import { useState } from 'react'
import Navbar from './components/Navbar.jsx'
import SurveyForm from './components/SurveyForm.jsx'
import SurveyResult from './components/SurveyResult.jsx'
import { movies } from './data/movies.js'
import { useSurveyForm } from './hooks/useSurveyForm.js'

function App() {
  const [surveyResult, setSurveyResult] = useState(null)
  const surveyForm = useSurveyForm(setSurveyResult)

  return (
    <main className="min-h-screen bg-gray-100 pb-8">
      <Navbar />
      {surveyResult ? (
        <SurveyResult
          data={surveyResult}
          onRestart={() => setSurveyResult(null)}
        />
      ) : (
        <SurveyForm
          movies={movies}
          values={surveyForm.values}
          errors={surveyForm.errors}
          onChange={surveyForm.handleChange}
          onSubmit={surveyForm.handleSubmit}
          onReset={surveyForm.handleReset}
        />
      )}
    </main>
  )
}

export default App
