import { useRef } from 'react'
import { ArrowRight, FolderPlus } from 'lucide-react'
import ErrorMessage from "../../components/error/Error.jsx"
import { useState } from 'react'

const AddCategory = () => {
  const nameRef = useRef(null);

  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault()
    const name = nameRef.current.value
    console.log("Category Name:", name)

    try{
      const res = await fetch('http://localhost:3000/api/v1/seller/create-category', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
      body: JSON.stringify({ name })
    })
    const data = await res.json();
    if(!res.ok){
      console.error(data.errorMessage)
      throw new Error(data.errorMessage || "An error occurred while adding the category.");
    }
    setError(""); // Clear any previous error
    console.log("Response:", data)
  } catch (error) {
    console.error("Error occurred while adding category:", error);
    setError(error.message || "An error occurred while adding the category.");
  }
}

  return (
    <main className="min-h-[calc(100vh-76px)] bg-[#f5f7f1] px-4 py-10 sm:px-6 sm:py-16">
      <div className="mx-auto max-w-xl overflow-hidden rounded-[2rem] bg-white shadow-[0_24px_70px_rgba(27,54,43,0.12)]">
        <header className="relative overflow-hidden bg-[#173c31] px-6 py-8 text-white sm:px-9">
          <div className="pointer-events-none absolute -right-14 -top-16 size-44 rounded-full border-[28px] border-white/5" />
          <div className="relative flex items-center gap-4">
            <span className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-[#d9f36a] text-[#173c31]">
              <FolderPlus size={23} strokeWidth={2.2} aria-hidden="true" />
            </span>
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#cfe0c5]">
                Seller dashboard
              </p>
              <h1 className="mt-1 text-2xl font-bold tracking-[-0.04em]">
                Add category
              </h1>
            </div>
          </div>
        </header>
        { error && <ErrorMessage errorMessage={error} /> }  

        <form onSubmit={handleSubmit} className="px-6 py-8 sm:px-9 sm:py-9">
          <label className="block text-sm font-semibold text-[#29483c]" htmlFor="category-name">
            Category name
            <input
              id="category-name"
              type="text"
              name="categoryName"
              placeholder="Enter category name"
              ref={nameRef}
              className="mt-2 block w-full rounded-xl border border-[#dfe5da] bg-white px-4 py-3 text-sm text-[#173c31] outline-none transition placeholder:text-[#9aa69c] focus:border-[#789a37] focus:ring-4 focus:ring-[#d9f36a]/25"
              required
              autoFocus
            />
          </label>

          <div className="mt-8 flex flex-col-reverse gap-3 border-t border-[#edf0e8] pt-6 sm:flex-row sm:justify-end">
            <button
              type="reset"
              className="h-12 rounded-xl border border-[#dfe5da] px-6 text-sm font-semibold text-[#29483c] transition hover:bg-[#f5f7f1] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#96b52c]"
            >
              Clear
            </button>
            <button
              type="submit"
              className="group flex h-12 items-center justify-center gap-2 rounded-xl bg-[#173c31] px-6 text-sm font-semibold text-white shadow-sm transition-all hover:bg-[#245744] hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#96b52c]"
            >
              Add category
              <ArrowRight
                size={17}
                className="transition-transform group-hover:translate-x-1"
                aria-hidden="true"
              />
            </button>
          </div>
        </form>
      </div>
    </main>
  )
}

export default AddCategory