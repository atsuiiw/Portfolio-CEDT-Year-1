import { type Project } from "./interface/project.interface";
import cwendaImage_01 from "../assets/images/cwenda_01.png";
import cwendaImage_02 from "../assets/images/cwenda_02.png";
import cwendaImage_03 from "../assets/images/cwenda_03.png";
import cwendaImage_04 from "../assets/images/cwenda_04.png";
import kit2codeImage_01 from "../assets/images/Kit2Code_01.png";
import kit2codeImage_02 from "../assets/images/Kit2Code_02.png";
import kit2codeImage_03 from "../assets/images/Kit2Code_03.png";
import xpensiveImage_01 from "../assets/images/xpensive_01.png";
import xpensiveImage_02 from "../assets/images/xpensive_02.png";

export function Projects() {
  function TechStack({
    element,
    name,
  }: {
    element: string[] | null;
    name: string;
  }) {
    if (element === null || element.length === 0) return null;

    return (
      <div className="flex gap-2 flex-wrap">
        <div className="font-bold"> {name} : </div>
        {element.map((temp, index) => (
          <div key={temp} className="text-base">
            {" "}
            {temp}
            {index < element.length - 1 && ", "}{" "}
          </div>
        ))}
      </div>
    );
  }

  function ITEM(item: Project, key: number) {
    return (
      <>
        <div
          key={key}
          className="w-5xl md:max-w-10/12 max-w-11/12 text-white mb-10 mx-auto bg-slate-800 px-10 py-8 md:px-20 md:py-16 rounded-lg shadow-xl/30"
        >
          <div className="flex justify-between mb-5">
            <h1 className="text-xl md:text-3xl font-bold mb-1">
              {" "}
              {item.name}{" "}
            </h1>
            <a
              href={item.link}
              target="_blank"
              className="
                md:text-md text-sm
                text-sky-200 self-center duration-100 hover:bg-slate-200 px-3 py-2 rounded-md
                border-2 hover:border-0 hover:text-slate-900
              "
            >
              {" "}
              Github{" "}
            </a>
          </div>
          <h2 className="text-wrap text-sky-100 mb-5"> {item.details} </h2>
          <div className="mb-5 text-sky-100">
            <TechStack
              name="Language"
              element={item.tech_stack.language}
              key={key}
            />
            <TechStack
              name="Frontend"
              element={item.tech_stack.frontend}
              key={key}
            />
            <TechStack
              name="Backend"
              element={item.tech_stack.backend}
              key={key}
            />
            <TechStack
              name="Database"
              element={item.tech_stack.database}
              key={key}
            />
          </div>
          {item.preview !== null && (
            <div className="md:flex md:flex-wrap block">
              {item.preview.map((e) => (
                <img src={e} className="md:w-1/2 w-full" />
              ))}
            </div>
          )}
        </div>
      </>
    );
  }

  const projectDetails: Project[] = [
    {
      name: "Cwenda",
      details:
        "Personal self-hosted calendar web app developed with NodeJs + TypeScript + React + Express.\n \
        User can run this on their own device to make sure their data is safe.\
        Optionaly for Chulalongkorn Students, MyCourseVille assignments can be imported via mcv-cli.",
      tech_stack: {
        language: ["TypeScript", "SQL", "HTML/CSS"],
        frontend: ["React", "TailwindCSS"],
        backend: ["NodeJs", "Express"],
        database: ["PostgreSQL"],
      },
      link: "https://github.com/atsuiiw/cwenda-2.0",
      preview: [cwendaImage_01, cwendaImage_02, cwendaImage_03, cwendaImage_04],
    },
    {
      name: "Kit2Code Frontend",
      details:
        "Currently developing Kit2Code frontend in a 2-person team using JavaScript + React. \
        A competitive programming grader for students to submit their code and get scored.",
      tech_stack: {
        language: ["Javascript", "HTML/CSS"],
        frontend: ["React", "TailwindCSS"],
        backend: null,
        database: null,
      },
      link: "https://github.com/Kit2Code/website",
      preview: [kit2codeImage_01, kit2codeImage_02, kit2codeImage_03],
    },
    {
      name: "Xpensive",
      details:
        "Personal income/expense webapp that visualize personal income and expense data. Developed with JavaScript + React.\
        Data can be filtered, sorted and categorize by tags making it easy to visualize personal spendings.",
      tech_stack: {
        language: ["JavaScript", "HTML/CSS", "SQL"],
        frontend: ["React", "Bootstrap"],
        backend: ["NodeJs", "Express"],
        database: ["PostgreSQL"],
      },
      link: "https://github.com/atsuiiw/Xpensive",
      preview: [xpensiveImage_01, xpensiveImage_02],
    },
  ];

  return (
    <>
      <h1 className="text-4xl md:text-6xl text-white font-bold mb-20 mx-auto text-center">
        {" "}
        Projects{" "}
      </h1>
      <div className="grid grid-cols-1 select-text">
        {projectDetails.map((item, key) => ITEM(item, key))}
      </div>
    </>
  );
}
