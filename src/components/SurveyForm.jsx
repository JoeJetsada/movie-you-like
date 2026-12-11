import FormActions from './form/FormActions.jsx'
import FormField from './form/FormField.jsx'
import MovieSelection from './form/MovieSelection.jsx'

function SurveyForm({
  movies,
  values,
  errors,
  onChange,
  onSubmit,
  onReset,
}) {
  return (
    <form
      className="mx-auto w-[640px] max-w-[calc(100%-2rem)] rounded-b-lg bg-white px-8 py-7 shadow-md"
      noValidate
      onSubmit={onSubmit}
    >
      <div className="space-y-6">
        <FormField
          id="name"
          label="ชื่อ"
          onChange={onChange}
          placeholder="กรอกชื่อของคุณ"
          value={values.name}
          error={errors.name}
        />

        <FormField
          id="email"
          label="อีเมล"
          onChange={onChange}
          placeholder="example@email.com"
          type="email"
          value={values.email}
          error={errors.email}
        />

        <MovieSelection
          error={errors.favoriteMovie}
          movies={movies}
          onChange={onChange}
          selectedMovie={values.favoriteMovie}
        />

        <div>
          <label
            className="mb-2 block text-sm font-medium text-gray-700"
            htmlFor="comment"
          >
            ความคิดเห็นเกี่ยวกับหนัง
          </label>
          <textarea
            className="min-h-24 w-full resize-y rounded-md border border-gray-300 bg-white px-4 py-3 text-sm text-gray-900 outline-none transition focus:border-purple-500 focus:ring-2 focus:ring-purple-200"
            id="comment"
            name="comment"
            onChange={onChange}
            placeholder="เขียนความคิดเห็นของคุณ..."
            value={values.comment}
          />
        </div>

        <FormActions onReset={onReset} />
      </div>
    </form>
  )
}

export default SurveyForm
