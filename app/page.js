export default function Home() {
  return (
    <>
      <div className="flex items-center justify-center h-[275px] lg:h-[220px]    ">
        <div className="logo items-center justify-center lg:flex   w-[98vw] h-[100px] ">
          <img  src="tea.gif" alt="Tea" className="   w-15 mx-auto lg:mx-0 lg:w-[120px] " />
          <div className="title   h-[100px] 
          w-[99vw] md:w-[auto]  text-white flex items-start justify-center font-bold text-6xl lg:text-5xl lg:items-end pb-14 lg:pb-0   ">
            Get Chai 
          </div>
        </div>
      </div>
      <div className="  caption flex flex-col items-center justify-center text-[11px] pb-10 ">
        <p className="pl-10">
          Lorem ipsum dolor sit, amet consectetur adipisicing elit. Dicta ad
          cumque alias.
        </p>
        <p className="pl-10">
          Lorem ipsum dolor sit, amet consectetur adipisicing
        </p>
        <p className="pl-10">
          Lorem ipsum dolor sit
        </p>
      </div>
      <div className=" w-[90vw] bg-zinc-700 rounded-4xl h-[1px] mt-9 flex justify-center items-center m-auto"></div>
      <div className="  mt-5 w-[95vw] h-[750px] mx-auto flex-col flex justify-center items-center gap-5 ">
        <div className="donate justify-center gap-8 flex flex-col items-center  w-[30%] h-[95%] ">
          <img
            width={150}
            src="https://media.tenor.com/1Z-K1uc9ilwAAAAi/usagyuun-laptop.gif"
            className=""
            alt="work"
          />
          <p className="font-bold  text-center">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Ratione!
          </p>
        </div>
        <div className="donate justify-center gap-8 flex flex-col items-center  w-[30%] h-[95%] ">
          <img width={250} src="coin.gif" alt="work" />
          <p className="font-bold  text-center">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Ratione!
          </p>
        </div>

        <div className="donate justify-center gap-8 flex flex-col items-center  w-[30%] h-[95%] ">
          <img width={200} src="community.gif" alt="work" />
          <p className="font-bold  text-center">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Ratione!
          </p>
        </div>
      </div>
            <div className=" w-[90vw] bg-zinc-700 rounded-4xl h-[1px] mt-9 flex justify-center items-center m-auto"></div>

    </>
  );
}
