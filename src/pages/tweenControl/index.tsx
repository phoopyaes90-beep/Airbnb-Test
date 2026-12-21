import { gsap } from "gsap";
import { useEffect, useRef } from "react";


const TweenControl = () => {
    const tweenRef = useRef<gsap.core.Tween | null>(null);
    const circleRef= useRef<gsap.core.Tween | null>(null);

    useEffect(() => {
        const getDistance = () => {
            return window.innerWidth < 640 ? 150 : 600;
        }
   tweenRef.current =  gsap.to(".tween", {
      duration: 3,
      x: getDistance(),
      rotation: 360,
      ease: "none",
      paused: true,
      
    });

    circleRef.current = gsap.to(".circle",{
        duration:1,
        rotation:360,
        transformOrigin:"right center",
        ease : "none",
       
    })
 return () => {
        tweenRef.current?.kill();
        circleRef.current?.kill();
 };
}, []);
  


    return (
        <div className="w-full min-h-screen p-4 sm:p-6 md:p-8 overflow-hidden">
        <div className="tween size-16 sm:size-20 bg-blue-500 rounded-md mt-5"></div>
        <div id="nav" className="flex flex-wrap gap-2 sm:gap-4 mt-8">
<button id="play" className="bg-green-500 text-white px-4 py-2 rounded" onClick={() => tweenRef.current?.play()}>play</button>
<button id="pause" className="bg-yellow-500 text-white px-4 py-2 rounded " onClick={() => tweenRef.current?.pause()}>pause</button>
<button id="reverse" className="bg-red-500 text-white px-4 py-2 rounded" onClick={() => tweenRef.current?.reverse()}>reverse</button>
<button id="restart" className="bg-blue-500 text-white px-4 py-2 rounded" onClick={() => tweenRef.current?.restart()}>restart</button>
</div>

<div className="circle size-50 bg-red-500 rounded-full mt-10"></div>


        
        </div>
        
        
    )

}

export default TweenControl