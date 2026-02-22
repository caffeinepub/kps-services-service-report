export default function CompanyHeader() {
  return (
    <header className="bg-gradient-to-r from-stone-800 to-stone-700 text-white shadow-lg print:shadow-none">
      <div className="container mx-auto px-4 py-6">
        <div className="flex items-center gap-6">
          <img
            src="/assets/generated/kps-logo.dim_200x200.png"
            alt="KPS Services Logo"
            className="h-20 w-20 object-contain"
          />
          <div className="flex-1">
            <h1 className="text-3xl font-bold tracking-tight">KPS SERVICES AND EQUIPMENT</h1>
            <p className="text-amber-400 font-semibold text-lg mt-1">
              Industrial Air Compressor Specialist
            </p>
            <p className="text-stone-300 text-sm mt-2">
              Air End Repair | Overhauling | AMC | Breakdown Service
            </p>
            <div className="flex gap-6 mt-3 text-sm">
              <div className="flex items-center gap-2">
                <span className="text-amber-400">📞</span>
                <span>+91 7877878972</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-amber-400">📧</span>
                <span>mukesh.rathore1004@gmail.com</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
