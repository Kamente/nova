/* eslint-disable react/prop-types */

function Pagination({totalPosts, postsPerPage, setCurrentPage, currentPage}) {
    let pages = [];
    for (let i = 1; i <= Math.ceil(totalPosts/postsPerPage); i++) {
      pages.push(i);
    }
  return (
    <div>
        {
            pages.map((page, index)=>{
                return <button key={index} className={`px-3 py-1 mr-2  ${page == currentPage ? 'text-custom-green border-b border-custom-green' : ''}`} onClick={()=>setCurrentPage(page)}>{page}</button>
            })
        }
    </div>
  )
}

export default Pagination