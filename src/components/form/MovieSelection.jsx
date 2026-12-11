function MovieSelection({ movies, selectedMovie, error, onChange }) {
  const errorId = 'favorite-movie-error'

  return (
    <fieldset aria-describedby={error ? errorId : undefined}>
      <legend className="mb-3 text-sm font-medium text-gray-700">
        เลือกหนังที่ชอบ
      </legend>
      <div className="space-y-3">
        {movies.map((movie) => {
          const value = `${movie.title} (${movie.year})`

          return (
            <label
              className="flex cursor-pointer items-start gap-3 text-gray-800"
              key={value}
            >
              <input
                checked={selectedMovie === value}
                className="mt-1 h-4 w-4 accent-purple-600"
                name="option"
                onChange={onChange}
                required
                type="radio"
                value={value}
              />
              <span>
                <span className="block text-sm">{value}</span>
                <span className="block text-sm text-gray-500">
                  Director: {movie.director}
                </span>
              </span>
            </label>
          )
        })}
      </div>
      {error && (
        <p className="mt-2 text-sm text-red-600" id={errorId}>
          {error}
        </p>
      )}
    </fieldset>
  )
}

export default MovieSelection
