
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function ResumeAnalyzer() {
  return (
    <main className="flex min-h-screen flex-col bg-gray-50 text-gray-900">
      <Navbar />

      <section className="flex flex-1 flex-col items-center justify-center px-10 py-20 text-center">
        <h1 className="text-4xl font-bold text-gray-900">
          AI Resume Analyzer
        </h1>

        <p className="mt-4 text-gray-600">
          Upload your resume and get AI-powered feedback to improve it.
        </p>
      </section>

      <Footer />
    </main>
  );
}
