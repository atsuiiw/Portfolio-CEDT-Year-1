import { type Project } from "./interface/project.interface";

export function Projects() {
  function ITEM(item: Project) {
    return (
      <>
        <div className="w-3xl max-w-screen text-white mb-10 ml-auto mr-auto">
          <h1 className="text-4xl font-bold mb-1"> {item.name} </h1>
          <h2 className="text-wrap"> {item.details} </h2>
        </div>
      </>
    );
  }

  const projectDetails: Project[] = [
    {
      name: "Cwenda",
      details:
        "Personal self-hosted calendar webapp develop with NodeJs + TypeScript + React + Express.\n \
                        User can run this on their own device and be able to secure their data.\
                        Optionaly for Chulalongkorn Students, MyCourseVille assignments can be imported via mcv-cli.",
      link: "https://github.com/atsuiiw/cwenda-2.0",
    },
    {
      name: "Kit2Code Frontend",
      details:
        "Currently solo developing Kit2Code frontend in a 2-person team using JavaScript + React. \
                        A competitive programming grader for students to submit their code and get scored.",
      link: "https://github.com/Kit2Code/website",
    },
    {
      name: "Xpensive",
      details:
        "Personal income/expense webapp that visualize personal income and expense data. Developed with JavaScript + React.\
                        Data can be filtered, sorted and categorize by tags making it easy to visualize personal spendings.",
      link: "https://github.com/atsuiiw/Xpensive",
    },
  ];

  return (
      <>
        <div className="w-full grid">
            {projectDetails.map((item) => ITEM(item))}
        </div>
      </>
  )
}
