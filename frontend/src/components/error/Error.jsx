import { CircleAlert } from 'lucide-react'

const Error = ({ errorMessage }) => {
  const message = errorMessage || 'Please try again in a moment.'

  return (
    <div
      role="alert"
      className="flex items-start gap-3 rounded-2xl border border-[#f2d8d5] bg-[#fff7f5] p-4 text-left"
    >
      <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-[#fff0ee] text-[#b5473c]">
        <CircleAlert size={22} strokeWidth={1.8} aria-hidden="true" />
      </div>
      <div className="min-w-0">
        <p className="text-sm font-semibold text-[#8f342c]">
          We couldn’t complete your request
        </p>
        <p className="mt-1 break-words text-sm leading-5 text-[#718078]">
          {message}
        </p>
      </div>
    </div>
  )
}

export default Error