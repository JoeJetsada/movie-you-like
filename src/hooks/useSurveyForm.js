import { useState } from 'react'
import { validateSurvey } from '../utils/validation.js'

const initialValues = {
  name: '',
  email: '',
  favoriteMovie: '',
  comment: '',
}

export function useSurveyForm(onSuccess) {
  const [values, setValues] = useState(initialValues)
  const [errors, setErrors] = useState({})

  const handleChange = (event) => {
    const { name, value } = event.target
    const fieldName = name === 'option' ? 'favoriteMovie' : name

    setValues((currentValues) => ({
      ...currentValues,
      [fieldName]: value,
    }))
    setErrors((currentErrors) => ({
      ...currentErrors,
      [fieldName]: undefined,
    }))
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    const validationErrors = validateSurvey(values)

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors)
      return
    }

    onSuccess(values)
  }

  const handleReset = () => {
    setValues(initialValues)
    setErrors({})
  }

  return {
    values,
    errors,
    handleChange,
    handleSubmit,
    handleReset,
  }
}
