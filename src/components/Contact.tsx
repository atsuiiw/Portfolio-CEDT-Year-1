import { contacts } from "../contacts/contacts";

export function Contact() {
  const iconClass: string = `
        w-15 h-15
        md:w-20 md:h-20 hover:cursor-pointer
        duration-100 hover:scale-105
        active:opacity-90 active:scale-95
    `;

  return (
    <>
      <h1 className="text-4xl md:text-6xl text-white font-bold mb-10 mx-auto text-center">
        {" "}
        Contact{" "}
      </h1>
      <h1 className="text-center text-xl md:text-2xl text-white mb-10">
        {" "}
        ✉️ :{" "}
        <span
          className="text-pink-200 underline underline-offset-4 hover:cursor-pointer duration-100 hover:opacity-80 active:opacity-50"
          onClick={() =>
            navigator.clipboard.writeText("tanapan.contact@gmail.com")
          }
        >
          {" "}
          tanapan.contact@gmail.com{" "}
        </span>{" "}
        <span className="ml-5 text-sm md:inline-flex hidden">
          {"<"}- click to copy
        </span>
      </h1>
      <div className="flex gap-5 justify-center mb-10">
        {contacts.length !== 0 &&
          contacts.map((item) => (
            <a href={item.link} target="_blank">
              <img className={iconClass} src={item.logo} />
            </a>
          ))}
      </div>
      <h2 className="text-center text-slate-200 mb-20 text-md"> @atsuiiw </h2>
      <div className="opacity-0"> - </div>
    </>
  );
}
