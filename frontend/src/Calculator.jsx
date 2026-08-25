import { useState } from "react"
import "./output.css"
import "./style.css"
export default function Calculator(){
    const[display,setdisplay]=useState("")
    const handleclick=(a)=>{
        setdisplay(display+a)
    }
    return(
        <div className="min-h-screen bg-[url('/images/sufyan-SRSHFfvv5pk-unsplash.jpg')] bg-cover bg-no-repeat bg-center">
        <div className="h-100 w-80 bg-blue-950 flex-col flex items-center justify-center  rounded-4xl">
            <input type="text" placeholder="0" value={display}  className=" bg-amber-50 w-70 h-15  rounded-2xl relative top-2.5 " />
            <div className="h-80 w-80 flex gap-4 pt-20 pl-4">
                <div className="flex flex-col gap-5">
                <button className="h-15 w-15 bg-blue-500/20 border-2 text-blue-300 border-blue-500/30 hover:bg-blue-500/40 rounded-2xl"  onClick={()=>handleclick("/")}>/</button>
                <button className="h-15 w-15  bg-blue-500/20 border-2 text-blue-300 border-blue-500/30 hover:bg-blue-500/40 rounded-2xl" onClick={()=>handleclick("*")}>*</button>
                <button className="h-15 w-15  bg-blue-500/20 border-2 text-blue-300 border-blue-500/30 hover:bg-blue-500/40 rounded-2xl" onClick={()=>handleclick("+")}>+</button>
                <button className="h-15 w-15  bg-blue-500/20 border-2 text-blue-300 border-blue-500/30 hover:bg-blue-500/40 rounded-2xl" onClick={()=>handleclick("-")}>-</button>
                </div>
                <div className="flex flex-col gap-5">
                <button className="h-15 w-15 bg-white/10  text-white hover:bg-white/20 border-2  backdrop-blur-md rounded-2xl" onClick={()=>handleclick("7")} >7</button>
                <button className="h-15 w-15 rounded-2xl  bg-white/10  text-white hover:bg-white/20 border-2  backdrop-blur-md " onClick={()=>handleclick("4")}>4</button>
                <button className="h-15 w-15  bg-white/10  text-white hover:bg-white/20 border-2  backdrop-blur-md  rounded-2xl" onClick={()=>handleclick("1")} >1</button>
                <button className="h-15 w-15  bg-blue-600 text-white shadow-lg  rounded-2xl" onClick={()=>setdisplay(eval(display))}>=</button>
                </div>
                <div className="flex flex-col gap-5">
                <button className="h-15 w-15  bg-white/10  text-white hover:bg-white/20 border-2  backdrop-blur-md   rounded-2xl " onClick={()=>handleclick("8")}>8</button>
                <button className="h-15 w-15  bg-white/10  text-white hover:bg-white/20 border-2  backdrop-blur-md   rounded-2xl" onClick={()=>handleclick("5")}>5</button>
                <button className="h-15 w-15  bg-white/10  text-white hover:bg-white/20 border-2  backdrop-blur-md   rounded-2xl" onClick={()=>handleclick("2")}>2</button>
                <button className="h-15 w-15  bg-white/10  text-white hover:bg-white/20 border-2  backdrop-blur-md   rounded-2xl" onClick={()=>handleclick("0")}>0</button>
                </div>
                <div className="flex flex-col gap-5">
                <button className="h-15 w-15  bg-white/10  text-white hover:bg-white/20 border-2  backdrop-blur-md rounded-2xl" onClick={()=>handleclick("9")}>9</button>
                <button className="h-15 w-15  bg-white/10  text-white hover:bg-white/20 border-2  backdrop-blur-md rounded-2xl" onClick={()=>handleclick("6")}>6</button>
                <button className="h-15 w-15  bg-white/10  text-white hover:bg-white/20 border-2  backdrop-blur-md rounded-2xl" onClick={()=>handleclick("3")}>3</button>
                <button className="h-15 w-15 bg-rose-500/20 text-rose-400 border border-rose-500/30 hover:bg-rose-500/40 rounded-2xl" onClick={()=>setdisplay("")}>c</button>
                </div>
            </div>
        </div>
        </div>
        
    )
}