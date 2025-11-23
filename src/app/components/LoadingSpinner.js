export default function LoadingSpinner() {
  return (
    <div
      role="status"
      aria-live="polite"
      className="flex justify-center my-8"
    >
      <div
        className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-blue-600"
        aria-hidden="true"
      ></div>
      <span className="sr-only">Loading...</span>
    </div>
  )
}
