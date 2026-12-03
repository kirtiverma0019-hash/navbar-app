import Navbar from "./components/Navbar";

export default function App() {
  return (
    <div>
      <Navbar />
      <main className="main-content">
        <h1>Responsive Navbar Demo</h1>
        <p>
          Resize your browser window across mobile, tablet, and desktop widths
          to test the layout and transitions.
        </p>
      </main>
    </div>
  );
}