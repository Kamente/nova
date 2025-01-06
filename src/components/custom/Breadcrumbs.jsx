/* eslint-disable react/prop-types */
import { ChevronRight } from "lucide-react"
import { Link } from "react-router-dom"

function Breadcrumbs({link}) {
  return (
    <div className="flex flex-wrap items-center gap-1 mt-5 px-4 lg:px-10">
            <Link to='/' className="text-gray-500">Home</Link>
            <ChevronRight color="#9e9e9e" size={16}/>
            <span className="text-gray-400 text-sm">{link}</span>
        </div>
  )
}

export default Breadcrumbs