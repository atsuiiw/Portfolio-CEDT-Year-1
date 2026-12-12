import linkedinIcon from "../assets/linkedin.png";
import githubIcon from "../assets/github.png";
import instagramIcon from "../assets/instagram.png";
import facebookIcon from "../assets/facebook.png";

export function Contact() {
  const iconClass: string = `
        w-20 h-20 hover:cursor-pointer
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
        <span className="text-pink-200 underline underline-offset-4">
          {" "}
          tanapan.contact@gmail.com{" "}
        </span>{" "}
      </h1>
      <div className="flex gap-5 justify-center mb-10">
        <a
          href="https://www.linkedin.com/in/tanapan-macmyraxa/"
          target="_blank"
        >
          <img
            onClick={() => console.log("hello")}
            className={iconClass}
            src={linkedinIcon}
          />
        </a>
        <a href="https://www.github.com/atsuiiw/" target="_blank">
          <img className={iconClass} src={githubIcon} />
        </a>
        <a href="https://www.instagram.com/import_.pan/" target="_blank">
          <img className={iconClass} src={instagramIcon} />
        </a>
        <a href="https://www.facebook.com/pan.wgo.7/" target="_blank">
          <img className={iconClass} src={facebookIcon} />
        </a>
      </div>
      <h2 className="text-center text-slate-200 mb-20 text-md"> @atsuiiw </h2>
      <div className="opacity-0"> - </div>
    </>
  );
}
