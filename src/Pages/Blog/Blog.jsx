import "./Blog.css"
import Blogcard from '../../Components/Blogcard/Blogcard';
import blogdata from '../../data/posts.json'
import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";

export default function Blog() {
  const { category } = useParams();
    const[seleCtedcategory,setselectedCategory]=useState("all")
    const[searchterm,setsearchterm]=useState("")
    const [viewMode, setViewMode] = useState("grid");
    useEffect(() => {
      window.scrollTo({
  top: 0,
  behavior: "smooth"
});
  if (category) {
    setselectedCategory(category);
  } else {
    setselectedCategory("all");
  }
}, [category]);
  const posts=blogdata.posts;
  const categories=blogdata.categories;
const filterposts = posts.filter((post) => {
  const matchesCategory =
    seleCtedcategory === "all" || post.category === seleCtedcategory;

  const matchesSearch =
    post.title.toLowerCase().includes(searchterm.toLowerCase()) ||
    post.excerpt.toLowerCase().includes(searchterm.toLowerCase());

  return matchesCategory && matchesSearch;
});
 
  

  const results=filterposts.map((post)=>{
    return(
      <>
    <Blogcard post={post} viewMode={viewMode}/>
      </>
    )
    

  }
)


  function changecategory(category){
    setselectedCategory(category)
  }
  function resetFilters() {
  setselectedCategory("all");
  setsearchterm("");
}
  return (
    <>
   <div className='container blog-page'>
      <section className="blog-hero text-center my-5 bg-black">
       <div className="blog-hero-content">
        <span className='blog-hero-label'>مدونتنا</span>
        <h1><span>استكشف</span> <span className="article">مقالاتنا</span></h1>
        <p>اكتشف الدروس والرؤى وأفضل الممارسات للتطوير الحديث</p>

      </div>
    </section>

    <div className="blog-filters">
      <input
        type="text"
        placeholder="ابحث عن المقالات..."
        className="blog-search"
        value={searchterm}
        onChange={(event)=>setsearchterm(event.target.value)}
        />

      <div className="blog-category-filter">
      <button className={seleCtedcategory==="all"?"active":""} onClick={()=>changecategory("all")}>كل المقالات</button>
      {categories.map((category)=>{
      return <button className={seleCtedcategory===category.name?"active":""} key={category.name} onClick={()=>changecategory(category.name)}>{category.name}</button>
      
    })}
  </div>

  


    </div>
    <div className="blog-tools">

      <div className="blog-tools-info">
   <p className="blog-count">
  عرض {filterposts.length} مقالات في{" "}
  {categories.find((category) => category.name === seleCtedcategory)?.name}
</p>

    
  </div>

  <div className="blog-view-toggle">

    <button className={viewMode==="grid"?"active" :""}
    onClick={()=>setViewMode("grid")}>
      <i className="fa-solid fa-grip"></i>
    </button>

    <button className={viewMode==="list"?"active" :""}
    onClick={()=>setViewMode("list")}>
      <i className="fa-solid fa-list"></i>
    </button>
        {(seleCtedcategory !== "all" || searchterm !== "") && (
    <button className="clear-filter" onClick={resetFilters}>
      مسح الفلتر
      <i className="fa-solid fa-xmark"></i>
    </button>)}
  </div>

</div>
     <div className={`blog-cards-container ${viewMode}`}>
     {filterposts.length > 0 ? ( results) :
      <div className="empty-state">
  <div className="empty-icon">😠</div>

  <h2>لا توجد مقالات</h2>

  <p>
    حاول تعديل البحث أو الفلتر للعثور على ما تبحث عنه.
  </p>

  <button onClick={resetFilters}>
    <i className="fa-solid fa-arrows-rotate"></i>
    إعادة تعيين الفلاتر
  </button>
</div>}
    </div>
   </div>
   
    
    </>
  )
}
