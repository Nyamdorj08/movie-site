import MovieIcon from "@/app/_icon/MovieIcon";

export default function Footer() {
  return (
    <footer className="w-full bg-[#4338CA] text-white py-12 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-10">
        {/* --- LEFT SIDE --- */}
        <div>
          <div className="flex items-center gap-2 text-lg font-semibold">
            <span className="text-2xl ">
              <MovieIcon className="text-white bg-black" />
            </span>
            <span>Movie Z</span>
          </div>
          <p className="mt-4 text-sm opacity-80">
            © 2024 Movie Z. All Rights Reserved.
          </p>
        </div>

        {/* --- CONTACT INFO --- */}
        <div>
          <h3 className="text-lg font-semibold mb-4">Contact Information</h3>

          <div className="flex items-center gap-3 mb-3">
            <span>✉️</span>
            <div>
              <p className="text-sm font-medium">Email:</p>
              <p className="text-sm opacity-80">support@movieZ.com</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <span>📞</span>
            <div>
              <p className="text-sm font-medium">Phone:</p>
              <p className="text-sm opacity-80">+976 (11) 123-4567</p>
            </div>
          </div>
        </div>

        {/* --- SOCIAL LINKS --- */}
        <div>
          <h3 className="text-lg font-semibold mb-4">Follow us</h3>

          <div className="flex gap-6 text-sm opacity-90">
            <a href="#">Facebook</a>
            <a href="#">Instagram</a>
            <a href="#">Twitter</a>
            <a href="#">Youtube</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
