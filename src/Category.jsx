import { TiThSmallOutline } from "react-icons/ti";
import { MdOutlineFreeBreakfast } from "react-icons/md";
import { LuSoup } from "react-icons/lu";
import { GiNoodles } from "react-icons/gi";
import { MdFoodBank } from "react-icons/md";
import { GiFullPizza } from "react-icons/gi";
import { GiHamburger } from "react-icons/gi";
 const Categories = [
    {
        id:1,
        name:"All",
        Image:<TiThSmallOutline  className="w-15 h-15
         text-green-600"/>,
    },
    {
        id:2,
        name:"breakfast",
        Image:<MdOutlineFreeBreakfast  className="w-15 h-15
         text-green-600"/>,
    },
    {
        id:3,
        name:"soups",
        Image:<LuSoup className="w-15 h-15
          text-green-600"/>,
    },
    {
        id:4,
        name:"pasta",
        Image:<GiNoodles className="w-15 h-15
         text-green-600"/>,
    },
    {
        id:5,
        name:"main_course",
        Image:<MdFoodBank className="w-15 h-15
         text-green-600"/>,
    },
    {
        id:6,
        name:"pizza",
        Image:<GiFullPizza
className="w-15 h-15 text-green-600"/>,
    },
    {
        id:7,
        name:"burger",
        Image:<GiHamburger className="w-15 h-15
         text-green-600"/>,
    },
]
export default Categories
