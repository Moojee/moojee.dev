export default function Footer(){
  return (
    <footer className="py-4 border-top">
      <div className="container small text-center text-body-secondary">
        © {new Date().getFullYear()} Moojee. Built with React + Vite + Bootstrap.
      </div>
    </footer>
  );
}
