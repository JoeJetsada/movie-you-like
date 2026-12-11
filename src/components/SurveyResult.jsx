function SurveyResult({ data, onRestart }) {
  return (
    <section className="mx-auto w-[640px] max-w-[calc(100%-2rem)] rounded-b-lg bg-white px-8 py-7 shadow-md">
      <div className="rounded-md border border-green-200 bg-green-50 px-5 py-4">
        <div className="flex items-center gap-2 text-green-700">
          <svg
            aria-hidden="true"
            className="h-5 w-5"
            fill="none"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="2" />
            <path
              d="m8 12 2.5 2.5L16 9"
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
            />
          </svg>
          <h2 className="font-medium">ส่งแบบสำรวจสำเร็จ!</h2>
        </div>

        <dl className="mt-4 space-y-2 text-sm">
          <div className="grid grid-cols-[90px_1fr]">
            <dt className="text-gray-500">ชื่อ:</dt>
            <dd className="text-purple-600">{data.name}</dd>
          </div>
          <div className="grid grid-cols-[90px_1fr]">
            <dt className="text-gray-500">อีเมล:</dt>
            <dd className="text-purple-600">{data.email}</dd>
          </div>
          <div className="grid grid-cols-[90px_1fr]">
            <dt className="text-gray-500">หนังที่เลือก:</dt>
            <dd className="text-purple-600">{data.favoriteMovie}</dd>
          </div>
          <div className="border-t border-green-200 pt-3">
            <dt className="text-gray-500">ความคิดเห็น:</dt>
            <dd className="mt-2 text-gray-700">{data.comment || '-'}</dd>
          </div>
        </dl>
      </div>

      <button
        className="mt-5 flex w-full items-center justify-center gap-2 rounded-md bg-gray-900 px-5 py-3 text-sm font-medium text-white transition hover:bg-black"
        onClick={onRestart}
        type="button"
      >
        <svg
          aria-hidden="true"
          className="h-4 w-4"
          fill="none"
          viewBox="0 0 24 24"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M4 4v5h5M20 20v-5h-5M5.5 15a7 7 0 0 0 11.8 2.5M18.5 9A7 7 0 0 0 6.7 6.5"
            stroke="currentColor"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
          />
        </svg>
        ทำแบบสำรวจใหม่
      </button>
    </section>
  )
}

export default SurveyResult
