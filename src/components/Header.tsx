import icon from "../assets/atsuiiw.png";

export function Header() {
  const linkClass = `text-sky-100 hover:text-sky-300 duration-100`;

  return (
    <>
      <div className="h-screen w-full flex justify-center align-middle">
        <div className="block md:flex self-center md:justify-between gap-10 text-white">
          <img
            src={icon}
            className="w-50 h-50 mb-5 self-center block md:hidden rounded-full shadow-2xl/30 mx-auto"
          />
          <div className="text-center md:text-start">
            <h1 className="text-6xl md:text-8xl lg:text-9xl font-bold mb-2">
              {" "}
              Portfolio{" "}
            </h1>
            <h2 className="text-4xl mb-2"> Tanapan Macmyaraxa </h2>
            <h2 className="text-2xl mb-5 text-pink-200">
              {" "}
              Chulalongkorn University{" "}
            </h2>
            <div>
              <a
                className={linkClass}
                href="tanapan.contact@gmail.com"
                target="_blank"
              >
                {" "}
                Email ⋅{" "}
              </a>
              <a
                className={linkClass}
                href="https://www.linkedin.com/in/tanapan-macmyraxa/"
                target="_blank"
              >
                {" "}
                Linkedin ⋅{" "}
              </a>
              <a
                className={linkClass}
                href="https://www.instagram.com/import_.pan"
                target="_blank"
              >
                {" "}
                Instagram ⋅{" "}
              </a>
              <a
                className={linkClass}
                href="https://www.discord.com/users/501235238693896192"
                target="_blank"
              >
                {" "}
                Discord ⋅{" "}
              </a>
              <a
                className={linkClass}
                href="https://line.me/ti/p/zzrenze"
                target="_blank"
              >
                {" "}
                Line{" "}
              </a>
            </div>
          </div>
          <img
            src={icon}
            className="w-50 h-50 self-center hidden md:block rounded-full shadow-2xl/30 hover:scale-110 duration-200 hover:cursor-pointer active:scale-90"
          />
        </div>
      </div>
    </>
  );
}
