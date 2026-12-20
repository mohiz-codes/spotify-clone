import Frame from "../assets/Frame.svg"
export default function Login() {

    return (
    <div className="min-h-screen w-full">
    
        <nav className="flex w-full justify-center border-b border-gray-200 py-6">
            <img src={Frame}></img>
        </nav>
        
        <div className="w-full mx-auto max-w-114 px-6 ">

            <h1 className= "text-center mt-7 font-bold text-3xl">Create your Account </h1>

        <div className="flex flex-col mt-8 gap-4">

        <div className="flex flex-col gap-2">
            <label className="font-bold font-[#6A6A6A]">Enter your Username</label>
            <input placeholder="Username" className="border py-3 px-3 rounded border-[#6A6A6A]"></input>
        </div>

         <div className="flex flex-col gap-2">
            <label className="font-bold font-[#6A6A6A]">Enter your Email address</label>
            <input placeholder="Email address" className="border py-3 px-3 rounded border-[#6A6A6A]"></input>
        </div>

        <div className="flex flex-col gap-2">
            <label className="font-bold font-[#6A6A6A]"> Enter your Password</label>
            <input placeholder="Password" type="Enter Password" className="border py-3 px-3 rounded border-[#6A6A6A]"></input>
        </div>

        <div className="flex flex-col gap-2">
            <label className="font-bold font-[#6A6A6A]"> Confirm Password</label>
            <input placeholder="Confirm password" type="Confirm Password" className="border py-3 px-3 rounded border-[#6A6A6A]"></input>
        </div>

        <div className="flex items-center justify-between">
            <div>
                <input type="checkbox" className="size-4 cursor-pointer"></input>
                <label className="ml-4">By Signing in, You will agree to our <a href="" className="underline">Terms & Conditions...</a></label>
            </div>
        </div>

       </div>
            
        <button type="submit"
                className="mt-6 block mx-auto cursor-pointer bg-[#1ED760] text-black font-bold px-14 py-3 rounded-[500px] whitespace-nowrap">SIGN UP</button>
    
     </div>
    </div>
    )
}