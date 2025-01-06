import Breadcrumbs from "@/components/custom/Breadcrumbs"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

function Login() {
  return (
    <div>
         <Breadcrumbs link='My account'/>
        <section className="px-4 lg:px-10 mt-5 lg:mt-10 mb-24">
        <h2 className="text-2xl lg:text-[32px] mb-4 lg:mb-8 font-semibold">My Account</h2>
        <form className="space-y-4">
        <h2 className="text-2xl lg:text-[32px] font-semibold">Login</h2>
        <div className="space-y-3">
            <label htmlFor="username">Username or email address <span className="text-[#757575]">*</span></label>
            <Input type="text" id="username" name="username" required/>
        </div>
        <div className="space-y-3">
            <label htmlFor="password">Password <span className="text-[#757575]">*</span></label>
            <Input type="password" id="password" name="password" required/>
        </div>
        <Button className="bg-custom-green rounded font-semibold hover:bg-[#5d9e54]">Log in</Button>
        </form>
        <div className="flex items-baseline gap-1 my-4 text-[#757575]">
                <input type="checkbox" name="rememberMe" id="rememberMe" />
                <label htmlFor="rememberMe">
                  Remember me
                </label>
              </div>
              <p className="text-custom-green">Lost your password?</p>
        </section>
    </div>
  )
}

export default Login