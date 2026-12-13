import icon from "../assets/atsuiiw.png";
import irlImg from "../assets/irlImg.jpg";
import { contacts } from "../contacts/contacts";
import resume from "../assets/resume.pdf";
import { useState } from "react";

export function Header() {
  const [imageStatus, setImageStatus] = useState<number>(0);

  const iconImages: string[] = [icon, irlImg];

  const handleChangeIcon = () => {
    if (imageStatus === iconImages.length - 1) setImageStatus(0);
    else setImageStatus(imageStatus + 1);
  };

  const linkClass = `text-sky-100 hover:text-sky-300 duration-100`;
  const iconClassInteractive = `duration-100 hover:scale-110 hover:cursor-pointer active:scale-90`;

  return (
    <>
      <div className="h-screen w-full flex justify-center align-middle">
        <div className="block md:flex self-center md:justify-between gap-10 text-white">
          <img
            src={iconImages[imageStatus]}
            onClick={() => handleChangeIcon()}
            className={
              "w-50 h-50 mb-5 self-center block md:hidden rounded-full shadow-2xl/30 mx-auto " +
              iconClassInteractive
            }
          />
          <div className="text-center md:text-start">
            <h1 className="text-6xl md:text-8xl lg:text-9xl font-bold mb-2">
              {" "}
              Portfolio{" "}
            </h1>
            <h2 className="text-4xl mb-2"> Tanapan Macmyaraxa </h2>
            <h2 className="text-2xl mb-5 text-pink-200">
              {" "}
              Chulalongkorn University (CEDT){" "}
            </h2>
            <div className="mb-5">
              {contacts.length !== 0 &&
                contacts.map((item, index) => (
                  <>
                    <a className={linkClass} href={item.link} target="_blank">
                      {" "}
                      {item.name}{" "}
                    </a>
                    {index !== contacts.length - 1 && <span> · </span>}
                  </>
                ))}
            </div>
            <a href={resume} download="tanapan_resume.pdf">
              <button className="text-2xl text-sky-100 hover:cursor-pointer hover:opacity-80 duration-100 border-2 px-4.5 py-2.5 rounded-md border-dashed">
                {" "}
                Resume⬇{" "}
              </button>
            </a>
          </div>
          <img
            src={iconImages[imageStatus]}
            onClick={() => handleChangeIcon()}
            className={
              "w-50 h-50 self-center hidden md:block rounded-full shadow-2xl/30 " +
              iconClassInteractive
            }
          />
        </div>
      </div>
    </>
  );
}
