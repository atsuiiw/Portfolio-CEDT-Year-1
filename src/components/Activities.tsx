// re-use work interface for this one
import { type WorkRecord } from "./interface/work.interface";

export function Activities() {
  const activitiesDetails: WorkRecord[] = [
    {
      title: "Larngear 26th",
      role: "Production Team",
      note: "Produced, filmed, and edited video content across the full event lifecycle, from applicant interviewdays to post-event recaps, for Chula Engineering’s high school camp.",
      duration: {
        start: "Oct. 2026",
        end: "Dec. 2026",
      },
      image: null,
    },
    {
      title: "E.Q. Witcom Camp Rayongwittayakom",
      role: "Head of Event & Graphic Team",
      note: "Led end-to-end camp operations across two consecutive years, overseeing cross-functional teams and aligning students with teachers.",
      duration: {
        start: "Jun- July 2024, 2025",
        end: "",
      },
      image: null,
    },
  ];

  function ITEM({ element }: { element: WorkRecord }) {
    return (
      <>
        <div className="md:max-w-10/12 max-w-11/12 md:w-4xl mx-auto md:px-20 md:py-16 px-10 py-8 bg-slate-800 rounded-lg mb-5 shadow-xl/30">
          <div className="flex justify-between">
            <h1 className="md:text-2xl text-xl font-bold text-white">
              {" "}
              {element.title}{" "}
            </h1>
            <div className="md:flex text-slate-200 self-center hidden">
              <h2 className="">{element.duration.start}</h2>
              {element.duration.end && (
                <h2>
                  <span className="mx-1">-</span>
                  {element.duration.end}
                </h2>
              )}
            </div>
          </div>
          <h1 className="md:text-lg text-md font-normal text-slate-200 md:mb-4">
            {" "}
            {element.role}{" "}
          </h1>
          <div className="md:hidden flex text-red-200 self-center mb-4">
              <h2 className="">{element.duration.start}</h2>
              {element.duration.end && (
                <h2>
                  <span className="mx-1">-</span>
                  {element.duration.end}
                </h2>
              )}
            </div>
          <h3 className="text-slate-200"> {element.note} </h3>
        </div>
      </>
    );
  }

  return (
    <>
      <div>
        <h1 className="text-4xl md:text-6xl text-white font-bold mb-20 mx-auto text-center">
          {" "}
          Activities{" "}
        </h1>
        {activitiesDetails.map((element) => (
          <ITEM element={element} />
        ))}
      </div>
    </>
  );
}
