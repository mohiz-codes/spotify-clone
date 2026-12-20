import Frame from "../assets/Frame.svg"
export default function Login() {

    return (
    <div className="min-h-screen w-full">
    
        <nav className="flex w-full justify-center border-b border-gray-200 py-6">
            <img src={Frame}></img>
        </nav>
        
        <div className="w-full mx-auto max-w-114 px-6 ">

        <div className="flex flex-col mt-8 gap-4">

        <div className="flex flex-col gap-2">
            <label className="font-bold font-[#6A6A6A]">Email address or username</label>
            <input placeholder="Email address or username" className="border py-3 px-3 rounded border-[#6A6A6A]"></input>
        </div>

        <div className="flex flex-col gap-2">
            <label className="font-bold font-[#6A6A6A]">Password</label>
            <input placeholder="Password" type="password" className="border py-3 px-3 rounded border-[#6A6A6A]"></input>
        </div>

            <div>
                <button type="submit"
                className=" cursor-pointer underline underline-offset-3">Forgot your password?</button>
            </div>

        <div className="flex items-center justify-between">
            <div>
                <input type="checkbox" className="size-4 cursor-pointer"></input>
                <label className="ml-4">Remember me</label>
            </div>

            <div>
               <button type="submit"
                className="cursor-pointer bg-[#1ED760] text-black font-bold px-8 py-3 rounded-[500px]">LOG IN</button>
            </div>
        </div>
    </div>
        
            <hr className="my-8 border-t-2 border-gray-200" />
            <h1 className="font-bold text-center">Don't have an account ?</h1>
            <button type="submit"
            className="w-full border cursor-pointer border-[#878787] rounded-full py-4 text-[#878787] font-bold mt-8">SIGN UP FOR SPOTIFY</button>
     </div>
    </div>
    )
}