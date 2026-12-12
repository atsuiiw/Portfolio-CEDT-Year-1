import icon from "../assets/atsuiiw.png"

export function Header() {

  return (
    <>
      <div className="h-screen w-screen flex justify-center align-middle">
        <div className="flex self-center text-white">
          <div className="mr-20">
            <h1 className="text-9xl font-bold mb-2"> Portfolio </h1>
            <h2 className="text-4xl"> Tanapan Macmyaraxa </h2>
            <h2 className="text-2xl mb-5"> @ Chulalongkorn University </h2>
            <div className="text-sky-200">
              <a href="tanapan.contact@gmail.com" target="_blank"> Email ⋅ </a>
              <a href="https://www.linkedin.com/in/tanapan-macmyraxa/" target="_blank"> Linkedin ⋅ </a>
              <a href="https://www.instagram.com/import_.pan" target="_blank"> Instagram ⋅ </a>
              <a href="https://www.discord.com/users/501235238693896192" target="_blank"> Discord ⋅ </a>
              <a href="https://line.me/ti/p/zzrenze" target="_blank"> Line </a>
            </div>
          </div>
          <img src={icon} className="w-50 h-50 self-center rounded-full shadow-2xl/30" />
        </div>
      </div>
    </>
  );
}