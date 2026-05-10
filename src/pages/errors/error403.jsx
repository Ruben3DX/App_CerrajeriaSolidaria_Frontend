import { Link } from 'react-router-dom'
import './error403.css'

function Error403() {
  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-base-200 px-6 py-12">
      <div className="mx-auto grid w-full max-w-5xl items-center gap-10 lg:grid-cols-[1.05fr_0.95fr]">
        <div className="relative mx-auto flex aspect-square w-full max-w-md items-center justify-center">
          <div className="error-403-lock-scene relative flex h-80 w-72 items-center justify-center">
            <div className="error-403-shadow absolute bottom-1 h-5 w-52 rounded-full bg-base-content/10 blur-sm" />

            <div className="relative flex h-72 w-56 items-center justify-center">
              <div className="error-403-shackle absolute top-2 h-28 w-28 rounded-t-full border-[14px] border-b-0 border-base-content/80 bg-transparent" />

              <div className="error-403-body absolute bottom-8 flex h-44 w-52 items-center justify-center rounded-[2rem] border-[10px] border-base-content/75 bg-primary shadow-2xl shadow-primary/20">
                <div className="absolute inset-4 rounded-[1.35rem] border-2 border-primary-content/35" />
                <div className="absolute left-1/2 top-1/2 h-10 w-10 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white shadow-inner">
                  <div className="absolute left-1/2 top-[30%] h-3 w-3 -translate-x-1/2 rounded-full bg-base-content/75" />
                  <div className="absolute left-1/2 top-[48%] h-4 w-1.5 -translate-x-1/2 rounded-b-full bg-base-content/75" />
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="text-center lg:text-left">
          <h1 className="text-8xl font-black leading-none text-primary sm:text-9xl">
            403
          </h1>
          <p className="mt-4 text-2xl font-bold leading-tight text-base-content sm:text-3xl">
            Aquest pany no s&apos;obre amb aquesta clau
          </p>
          <p className="mx-auto mt-5 max-w-xl text-lg leading-8 text-base-content/65 lg:mx-0">
            No tens permisos per entrar en aquesta zona. Hem deixat el passador ben posat perquè l&apos;accés està restringit.
          </p>
          <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row sm:justify-center lg:justify-start">
            <Link
              to="/"
              className="btn btn-primary"
            >
              Tornar a l&apos;inici
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Error403
