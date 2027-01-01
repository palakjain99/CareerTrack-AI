
export default function Navbar() {
  return (
    <nav className="flex flex-wrap items-center justify-between gap-4 bg-white px-6 py-5 shadow-sm">
      <h1 className="text-2xl font-bold text-blue-700">
        CareerTrack AI
      </h1>

      <div className="flex flex-wrap gap-5 text-sm font-medium text-gray-900">
        <a href="/">Home</a>
        <a href="/dashboard">Dashboard</a>
        <a href="/internships">Internships</a>
        <a href="/resume-analyzer">Resume Analyzer</a>
      </div>

      <button className="rounded-lg bg-blue-700 px-5 py-2 text-white">
        Login
      </button>
    </nav>
  );
}
