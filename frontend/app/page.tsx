
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Card from "@/components/Card";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-gray-50">

      <Navbar />

      <Hero />

      <section className="px-4 py-12 sm:px-6 sm:py-16 md:px-10">
        <h2 className="mb-10 text-center text-3xl font-bold text-gray-900">
          Everything You Need to Build Your Career
        </h2>

        <div className="mx-auto grid max-w-6xl gap-8 md:grid-cols-3">

          <Card
            title="Internship Tracking"
            description="Track all your internship applications in one place."
          />

          <Card
            title="AI Resume Analyzer"
            description="Get AI-powered suggestions to improve your resume."
          />

          <Card
            title="Smart Notifications"
            description="Never miss an important update or deadline."
          />

        </div>
      </section>

      <Footer />

    </main>
  );
}
