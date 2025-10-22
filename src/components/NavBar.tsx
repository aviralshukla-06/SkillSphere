import logo1 from "../images/logo.png";
import  {GenericButton} from "./GenericButton";
import { PageHeading } from "./PageHeading";
export const Navbar = () => {
  return (
    <nav className="flex justify-between items-center h-24 bg-white shadow-lg px-6">
  <div className="flex items-center gap-x-4">
    <img src={logo1} alt="SkillSphere Logo" className="h-[90%] w-28" />
    <span className="text-[#1E293B] text-2xl font-semibold">SkillSphere</span>
  </div>

  <div className="flex items-center gap-8 text-[#1E293B ] font-semibold text-2xl">
    <ul className="flex gap-8">
      <li>Explore</li>
      <li>Courses</li>
      <li>About</li>
      <li>Login</li>
    </ul>
    
    <GenericButton
      className="bg-gradient-to-r from-[#5B21B6] to-[#F97316] text-white h-12 w-32 rounded-2xl text-xl font-semibold"
      onClick={() => console.log("I am clicked")}
      text="Get Started"
    />
  </div>

</nav>

  );
};
