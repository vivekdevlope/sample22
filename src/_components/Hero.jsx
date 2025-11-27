import Button from "./Button"
import { RevealLinks } from "./RevealLinks"
import { HiMiniArrowTurnRightDown } from "react-icons/hi2";


function Hero() {
  return (
    <main className="flex lg:mt-20 flex-col lg:flex-row items-center justify-center min-h-[cal(90vh-6rem)] w-[80%] mx-auto">
        <div className="max-w-xl ml-[5%] md:mt-[60%] text-center lg:mt-0 absolute top-[30%]">
        {/* <RevealLinks/> */}
        <div className=" font-semibold text-2xl flex justify-center gap-3 items-center">
            Creative Agency <HiMiniArrowTurnRightDown className="text-3xl mt-3"/>

        </div>
        <div className="text-7xl  tracting-wider mt-2 mb-8">
            <h1 className="text-bold">
                Creative Solutions
            </h1>
            <h2 className="text-semibold">
                With people
            </h2>
            <h3>
                in Mind.            </h3>
        </div>
        <p className="text-base sm:text-lg md:text-xl lg:text-xl text-gray-600 mb-8">
        Elevate your business with RQAI FZE's innovative solutions, offering expert tools and services to streamline operations, enhance efficiency, and drive success.
        </p>
        <Button props={'Get In Touch'}/>
        </div>
    </main>
  )
}

export default Hero