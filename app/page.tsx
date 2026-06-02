import Link from 'next/link'

const Home = () => (
  <div className="flex min-h-screen flex-col items-center justify-center bg-gray-50">
    <div className="flex flex-col items-center gap-6 text-center">
      <h1 className="text-3xl font-bold text-gray-900">Welcome</h1>
      <p className="max-w-sm text-gray-500">
        Let&apos;s get started by setting up your personal goals.
      </p>
      <Link
        href="/onboarding"
        className="rounded-full bg-emerald-500 px-10 py-3 font-medium text-white transition-colors hover:bg-emerald-600"
      >
        Get started
      </Link>
    </div>
  </div>
)

export default Home
