import { type WorkRecord } from "./interface/work.interface";

export function Work() {
  const records: WorkRecord[] = [
    {
      title: "BUU POSN Camp",
      role: "Teacher Assistance",
      note: "Teach students from Eastern Thailand in Computer Programing, Data Structure and Algorithms.",
      duration: {
        start: "Oct. 2025",
        end: "Present",
      },
      image: null,
    },
  ];

  function ITEM({ element }: { element: WorkRecord }) {
    return (
      <>
        <div className="w-2xl max-w-11/12 mx-auto align-middle px-15 py-12 bg-slate-800 rounded-md shadow-xl/30">
          {element.image !== null && (
            <img src={element.image} className="w-30" />
          )}
          <div className="md:flex justify-between">
            <div className="text-2xl font-bold text-white">
              {" "}
              {element.title}{" "}
            </div>
            <div className="hidden md:block text-slate-200 self-center">
              {" "}
              {element.duration.start} - {element.duration.end}{" "}
            </div>
          </div>
          <div className="text-xl text-slate-200 md:mb-3 mb-1"> {element.role} </div>
          <div className="md:hidden block text-md text-red-200 mb-2">
            {" "}
            {element.duration.start} - {element.duration.end}
          </div>
          <div className="text-lg text-slate-200">{element.note}</div>
        </div>
      </>
    );
  }

  return (
    <>
      <h1 className="text-4xl md:text-6xl text-white font-bold mb-20 mx-auto text-center">
        {" "}
        Work{" "}
      </h1>
      <div className="">
        {records.length !== 0 && records.map((item) => <ITEM element={item} />)}
      </div>
    </>
  );
}
