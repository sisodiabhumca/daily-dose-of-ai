import Link from 'next/link';

export default function Hero() {
  return (
    <section className="relative pt-24 pb-16 md:pt-32 md:pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h1 className="text-4xl tracking-tight font-extrabold text-gray-900 sm:text-5xl md:text-6xl">
            <span className="block">Your Daily Dose of</span>
            <span className="block bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Artificial Intelligence
            </span>
          </h1>
          <p className="mt-3 max-w-md mx-auto text-base text-gray-500 sm:text-lg md:mt-5 md:text-xl md:max-w-3xl">
            Stay ahead with the latest AI news, tutorials, and insights. Join thousands of AI enthusiasts who get their daily dose of knowledge.
          </p>
          <div className="mt-8 flex justify-center gap-4">
            <Link
              href="/get-started"
              className="px-8 py-3 border border-transparent text-base font-medium rounded-md text-white bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 md:py-4 md:text-lg md:px-10 transition-all duration-200"
            >
              Get Started
            </Link>
            <Link
              href="/latest"
              className="px-8 py-3 border border-transparent text-base font-medium rounded-md text-blue-700 bg-blue-100 hover:bg-blue-200 md:py-4 md:text-lg md:px-10 transition-colors duration-200"
            >
              Read Latest
            </Link>
          </div>
          <div className="mt-8 flex justify-center">
            <div className="inline-flex items-center">
              <div className="flex -space-x-2 overflow-hidden">
                {[1, 2, 3, 4].map((i) => (
                  <img
                    key={i}
                    className="inline-block h-10 w-10 rounded-full ring-2 ring-white"
                    src={`https://i.pravatar.cc/150?img=${i + 10}`}
                    alt="User avatar"
                  />
                ))}
              </div>
              <p className="ml-4 text-sm text-gray-500">
                Join <span className="font-semibold text-blue-600">10,000+</span> AI enthusiasts
              </p>
            </div>
          </div>
        </div>
      </div>
      
      {/* Background gradient */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-4xl h-[500px] bg-gradient-to-b from-blue-50 to-transparent rounded-full filter blur-3xl opacity-50" />
      </div>
    </section>
  );
}
