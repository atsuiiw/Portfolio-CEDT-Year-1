import { Work } from "./components/Work";
import { Header } from "./components/Header";
import { Projects } from "./components/Projects";
import { Contact } from "./components/Contact";
import { Special } from "./components/SpecialButton";
import { Activities } from "./components/Activities";

function App() {
  return (
    <div className="bg-slate-700">
      <Special />
      <Header />
      <div className="mx-auto w-11/12 h-0.5 bg-slate-500 rounded-full shadow-2xl mb-20" />
      <Work />
      <div className="mx-auto w-11/12 h-0.5 bg-slate-500 rounded-full shadow-2xl mb-20 mt-20" />
      <Projects />
      <div className="mx-auto w-11/12 h-0.5 bg-slate-500 rounded-full shadow-2xl mb-20 mt-20" />
      <Activities />
      <div className="mx-auto w-11/12 h-0.5 bg-slate-500 rounded-full shadow-2xl mb-20 mt-20" />
      <Contact />
    </div>
  );
}

export default App;
