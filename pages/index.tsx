import Head from "next/head";
import Link from "next/link";

export default function Home() {
  return (
    <>
      <Head>
        <title>Forma Space - AI Interior Design</title>
        <meta
          name="description"
          content="Welcome to Forma Space - Your AI-powered interior design assistant."
        />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>

      <main className="min-h-screen flex flex-col bg-white">
        {/* Navbar */}
        <nav className="flex justify-between items-center p-6 max-w-7xl mx-auto w-full">
          <h1
            className="text-3xl font-extrabold text-indigo-700 cursor-pointer select-none"
            aria-label="Forma Space logo"
          >
            Forma Space
          </h1>
          <Link
            href="/upload"
            className="inline-block rounded-md bg-indigo-600 px-6 py-2 text-white font-semibold hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 transition"
            aria-label="Get started with Forma Space"
          >
            Get Started
          </Link>
        </nav>

        {/* Hero Section */}
        <section
          className="flex-grow flex flex-col justify-center items-center text-center px-6 max-w-4xl mx-auto mb-20"
          aria-label="Hero section"
          style={{ minHeight: "70vh" }}
        >
          <h2 className="text-5xl md:text-6xl font-extrabold leading-tight mb-6 text-indigo-700">
            Revolutionize Your Interior Design
          </h2>
          <p className="text-lg md:text-xl mb-10 text-gray-700 max-w-3xl">
            Upload photos of your room and let our AI transform them into stunning interiors
            with styles inspired by your taste.
          </p>

          <Link
            href="/upload"
            className="inline-block rounded-md bg-indigo-600 hover:bg-indigo-700 px-10 py-4 text-white text-xl font-semibold transition shadow-lg focus:outline-none focus:ring-4 focus:ring-indigo-400 focus:ring-opacity-50"
            aria-label="Try it now button"
          >
            Try It Now
          </Link>
        </section>

        {/* Features Section */}
        <section
          className="bg-gray-50 py-16 w-full"
          aria-label="Features section"
        >
          <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
            <FeatureCard
              title="AI Powered Styles"
              description="Our AI generates interior design styles tailored to your room's unique features."
            />
            <FeatureCard
              title="Easy Upload"
              description="Simply upload your room photos and see the transformation in seconds."
            />
            <FeatureCard
              title="Multiple Styles"
              description="Choose from modern, vintage, bold and more — all designed by AI."
            />
          </div>
        </section>

        {/* Footer */}
        <footer className="py-8 text-center text-gray-500 text-sm select-none">
          &copy; {new Date().getFullYear()} Forma Space. All rights reserved.
        </footer>
      </main>
    </>
  );
}

function FeatureCard({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  return (
    <article
      className="bg-white rounded-lg shadow-lg hover:shadow-2xl transition p-6 flex flex-col items-center text-center cursor-default"
      tabIndex={0}
      aria-label={title}
    >
      <h3 className="text-xl font-semibold mb-3 text-indigo-700">{title}</h3>
      <p className="text-gray-700">{description}</p>
    </article>
  );
}
