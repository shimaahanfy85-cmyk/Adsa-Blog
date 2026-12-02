
import { Link } from "react-router-dom"
import "./Blogcard.css"
export default function Blogcard(props) {
  const{post ,viewMode}=props

  

  return (
    <>
     <Link to={`/blog/${post.slug}`} className={`blog-card ${viewMode}`}>
       <div className="blog-card-image">
        <span>{post.category}</span>
        <img src={post.image} alt="" />
      </div>
      <div className="blog-card-content">
        
      <div className="blog-card-info">
        <p>{post.date}</p>
        <p>{post.readTime}</p>
      </div>

        <h2 className="blog-card-title">{post.title}</h2>
        <p className="blog-card-excerpt">{post.excerpt}</p>

      <div className="blog-card-footer">
        <div className="blog-card-author">
          <img src={post.author.avatar} alt="" />
          <div className="blog-card-author-details">
            <h3>{post.author.name}</h3>
            <p>{post.author.role}</p>
          </div>

        </div>
        <span><i className="fa-solid fa-arrow-left"></i></span>
      </div>

      </div>


     </Link>
    


    </>
  )
}
