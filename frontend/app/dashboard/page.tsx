
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function Dashboard() {
  return (
    <main className="flex min-h-screen flex-col bg-gray-50 text-gray-900">
      <Navbar />

      <section className="flex flex-1 flex-col items-center justify-center px-10 py-20 text-center">
        <h1 className="text-4xl font-bold text-gray-900">
          Student Dashboard
        </h1>

        <p className="mt-4 text-gray-600">
          Track your applications and career progress in one place.
        </p>
      </section>

      <Footer />
    </main>
  );
}
