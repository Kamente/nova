import { useState } from "react"
import Pagination from "../components/custom/Pagination";
import { newsData } from "@/lib/newsData";
import Breadcrumbs from "@/components/custom/Breadcrumbs";
import { Link } from "react-router-dom";

function Newsletter() {
    const [currentPage, setCurrentPage] = useState(1);
    const postsPerPage = 5;

    const indexOfLastPost = currentPage * postsPerPage;
    const indexOfFirstPost = indexOfLastPost - postsPerPage;
    const currentPosts = newsData.slice(indexOfFirstPost, indexOfLastPost);
  return (
    <div>
        <Breadcrumbs link='News & articles'/>
        <section className="px-10 mt-10 mb-24">
        <h2 className="text-[32px] mb-14 font-semibold">News & articles</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {currentPosts.map((post) => (
                <Link to={`/articles/${post.title}`} key={post.id} className="space-y-4">
                    <img src={post.image} alt="article image" className=" max-h-[248px] w-full object-cover "/>
                    <h2 className="font-semibold text-[22px]">{post.title}</h2>
                    <p className="text-gray-500 text-[17px]">{post.description}</p>
                </Link>
            ))}
        </div>
        <div className="text-center my-8">
        <Pagination totalPosts={newsData.length} postsPerPage={postsPerPage} setCurrentPage={setCurrentPage} currentPage={currentPage}/>
        </div>
        </section>
    </div>
  )
}

export default Newsletter