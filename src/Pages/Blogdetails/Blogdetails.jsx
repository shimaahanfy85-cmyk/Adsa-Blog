import "./Blogdetails.css";
import { useParams,Link} from 'react-router-dom'
import { useEffect} from 'react'
import blogdata from '../../data/posts.json'

export default function Blogdetails() {
    const {slug}=useParams();
    useEffect(() => {
  window.scrollTo(0, 0);
}, [slug]);
    const posts=blogdata.posts
    const post=posts.find((post)=>post.slug===slug)
    if (!post) {
  return <h2>المقال غير موجود</h2>;
}
const relatedPosts = posts.filter(
  (item) => item.slug !== slug && item.category === post.category
).slice(0, 3);
const contentParts = post.content.split("\n\n## ");
const intro = contentParts[0];
const sections = contentParts.slice(1);
const formattedSections = sections.map((section) => {
  const [title, content] = section.split("\n\n");
  return { title, content };
});

// console.log(contentParts);
// console.log(intro);

  return (
    <>
   <div className="blog-details-hero">

  {/* صورة المقال */}
  <img
    className="blog-details-cover"
    src={post.image}
    alt={post.title}
  />

  {/* بيانات المقال */}
  <div className="blog-details-info">
    <span>{post.category}</span>
    <span>{post.readTime}</span>
    <span>{post.date}</span>
  </div>

  {/* عنوان المقال وبيانات الكاتب */}
  <div className="blog-details-heading">

    <h1>{post.title}</h1>

    <div className="blog-details-author">

      <img
        className="blog-details-author-avatar"
        src={post.author.avatar}
        alt={post.author.name}
      />

      <div className="blog-details-author-info">
        <h3>{post.author.name}</h3>
        <p>{post.author.role}</p>
      </div>

    </div>

  </div>

</div>

{/* محتوى المقال */}
<div className="blog-details-content">

  <div className="blog-details-page-layout">

    {/* العمود الجانبي */}
    <aside className="blog-details-sidebar">

  <div className="blog-table-of-contents">

    <h3>
      محتويات المقال
      <i className="fa-solid fa-list"></i>
    </h3>

    <ul>
      {formattedSections.map((section, index) => (
        <li key={index}>
          <a href={`#section-${index}`}>
            <span>{section.title}</span>
            <span>{index + 1}</span>
          </a>
        </li>
      ))}
    </ul>

  </div>
  <div className="blog-details-meta">

  <div className="blog-details-meta-item">
    <i className="fa-regular fa-clock"></i>
    <div>
      <span>وقت القراءة</span>
      <p>{post.readTime}</p>
    </div>
  </div>

  <div className="blog-details-meta-item">
    <i className="fa-regular fa-calendar"></i>
    <div>
      <span>تاريخ النشر</span>
      <p>{post.date}</p>
    </div>
  </div>

</div>
<div className="blog-details-subscribe">
  <i className="fa-regular fa-envelope"></i>
  <h3>لا تفوتك جديدنا</h3>
  <p>. اشترك للحصول على أحدث المقالات.</p>
 <Link to="/blog" className="blog-details-more-link">
  تصفح المزيد
</Link>
</div>

</aside>

    {/* العمود الرئيسي */}
    <main className="blog-details-main">

      <div className="blog-details-layout">

        <p className="blog-details-intro">{intro}</p>

        {formattedSections.map((section, index) => (
<div
  className="blog-details-section"
  id={`section-${index}`}
  key={index}
>            <h2 className="blog-details-section-title">
              <i className="fa-solid fa-camera"></i>
              {section.title}
            </h2>

            <p>{section.content}</p>
          </div>
        ))}
        <div className="blog-details-tags">
  <h3>
     <i className="fa-solid fa-tags"></i>
     الوسوم:
  </h3>

  <div>
    {post.tags.map((tag, index) => (
      <span key={index}>{tag}</span>
    ))}
  </div>
</div>
<div className="blog-details-share">
  
  <h3 >
    <i className="fa-solid fa-share-nodes"></i>
    شارك المقال:</h3>

  <div>
    <button><i className="fa-brands fa-facebook-f"></i></button>
    <button><i className="fa-brands fa-x-twitter"></i></button>
    <button><i className="fa-brands fa-whatsapp"></i></button>
    <button><i className="fa-solid fa-link"></i></button>
  </div>
</div>
<div className="blog-details-author-card">
  <img src={post.author.avatar} alt={post.author.name} />

  <div>
    <h3>{post.author.name}</h3>
    <p>{post.author.role}</p>
    <p className="blog-details-author-bio">
  مصور محترف شغوف بمشاركة المعرفة والخبرات في عالم التصوير الفوتوغرافي.
</p>
  </div>
</div>

      </div>

    </main>

  </div>
  <div className="related-articles">

  <div className="related-articles-header">

    <div className="related-articles-title">
      <i className="fa-solid fa-newspaper"></i>

      <div>
        <h2>مقالات قد تعجبك</h2>
        <p>استكشف المزيد من المحتوى المميز</p>
      </div>
    </div>

    <Link to="/blog" className="related-articles-link">
      عرض الكل
      <i className="fa-solid fa-arrow-left"></i>
    </Link>

  </div>
  <div className="related-articles-grid">

  {relatedPosts.map((item) => (
    <Link
  to={`/blog/${item.slug}`}
  className="related-article-card"
  key={item.id}
>

      <div className="related-article-image">
        <img src={item.image} alt={item.title} />
        <span>{item.category}</span>
      </div>

      <h3>{item.title}</h3>

      <div className="related-article-footer">

        <div className="related-article-author">
          <img src={item.author.avatar} alt={item.author.name} />
          <span>{item.author.name}</span>
        </div>

        <span className="related-article-read-time">
          <i className="fa-regular fa-clock"></i>
          {item.readTime}
        </span>

      </div>

    </Link>
  ))}

</div>

</div>

</div>
    
    
    </>





  )
}
