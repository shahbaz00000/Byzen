const Loading = () => {
  return (
    <main className="flex min-h-[calc(100vh-76px)] items-center justify-center bg-[#f5f7f1] px-4 py-12">
      <div
        role="status"
        aria-live="polite"
        className="flex w-full max-w-sm flex-col items-center rounded-3xl border border-[#e5eadf] bg-white px-8 py-10 text-center shadow-[0_24px_70px_rgba(27,54,43,0.10)]"
      >
        <div
          aria-hidden="true"
          className="size-12 animate-spin rounded-full border-4 border-[#e5eadf] border-t-[#789a37]"
        />
        <p className="mt-6 text-lg font-semibold tracking-[-0.02em] text-[#173c31]">
          Loading
        </p>
        <p className="mt-2 text-sm leading-6 text-[#718078]">
          Please wait while we get things ready.
        </p>
      </div>
    </main>
  )
}

export default Loading