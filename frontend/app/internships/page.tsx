
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function Internships() {
  return (
    <main className="flex min-h-screen flex-col bg-gray-50 text-gray-900">
      <Navbar />

      <section className="flex flex-1 flex-col items-center justify-center px-10 py-20 text-center">
        <h1 className="text-4xl font-bold text-gray-900">
          Explore Internship Opportunities
        </h1>

        <p className="mt-4 text-gray-600">
          Browse and keep track of internship opportunities that match your interests.
        </p>
      </section>

      <Footer />
    </main>
  );
}
