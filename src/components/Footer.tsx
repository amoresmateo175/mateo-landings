export default function Footer() {
  return (
    <footer className="text-center p-6 border-t">
      <p className="text-gray-500">
        © {new Date().getFullYear()} Mateo's LandingPages
      </p>
    </footer>
  );
}