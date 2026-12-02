import { Link } from "react-router-dom";
import "./Home.css"
import blogdata from '../../data/posts.json'


export default function Home() {
 const featuredPosts = blogdata.posts.slice(0, 3);
 const latestPosts = [...blogdata.posts]
  .sort((a, b) => new Date(b.date) - new Date(a.date))
  .slice(0, 3);
  return (
    <>
    <div className="home-page">
      <div className="container">
      <section className="home-hero">
        <div className="home-hero-content">
<span className="home-hero-label">مرحباً بك في عدسة</span>
<h1 className="fw-bold display-4 mb-4">
  اكتشف <span>فن</span>
  <br />
  التصوير الفوتوغرافي
</h1>
<p className="home-hero-description">
  انغمس في أسرار المحترفين ونصائح عملية لتطوير مهاراتك في
  <br />
  التصوير.
</p>
<div className="home-hero-buttons d-flex justify-content-center gap-3 flex-wrap mt-4">
 <Link to="/blog" className="home-primary-btn">
  استكشف المقالات
  <i className="fa-solid fa-arrow-left"></i>
</Link>

<Link to="#" className="home-secondary-btn">
  أعرف المزيد
</Link>
</div>
<div className="home-hero-stats">

  <div className="stat-item">
    <i className="fa-solid fa-newspaper"></i>
    <h3>+50</h3>
    <p>مقالة</p>
  </div>

  <div className="stat-item">
    <i className="fa-solid fa-users"></i>
    <h3>+10K</h3>
    <p>قارئ</p>
  </div>

  <div className="stat-item">
    <i className="fa-solid fa-layer-group"></i>
    <h3>4</h3>
    <p>تصنيفات</p>
  </div>

  <div className="stat-item">
    <i className="fa-solid fa-pen-nib"></i>
    <h3>6</h3>
    <p>كُتّاب</p>
  </div>

</div>

        </div>
      </section>
      <section className="featured-articles">
        <div className="featured-articles-header">
  <div>
      <span className="featured-label">مميز</span>
   <h2 className="featured-title">مقالات مختارة</h2>
    <p className="featured-title-secondry mb-0">
      محتوى منتقى لبدء رحلة تعلمك
    </p>
  </div>

 <Link to="/blog" className="featured-all-btn">
    عرض الكل
   <i className="fa-solid fa-arrow-left"></i>
  </Link>
</div>
<div className="featured-articles-list">
{featuredPosts.map((post) => (
  <div key={post.id} className="featured-article-card">
  <Link
  to={`/blog/${post.slug}`}
  className="featured-article-link">
  <div className="featured-article-image">
  <img src={post.image} alt={post.title} />
</div>
<div className="featured-article-content">

  <div className="featured-article-meta">
    <span>{post.category}</span>
    <span>{post.readTime}</span>
  </div>

  <h3>{post.title}</h3>

  <p>{post.excerpt}</p>
  <div className="featured-article-footer">

  <div className="featured-author">
    <img src={post.author.avatar} alt={post.author.name} />

    <div>
      <h6>{post.author.name}</h6>
      <span>{post.date}</span>
    </div>
  </div>

  <span className="read-article">
   <span> اقرأ المقال</span>
    <i className="fa-solid fa-arrow-left"></i>
  </span>

</div>

</div>

</Link>

  </div>
))}

</div>

</section>
</div>
<section className="home-categories">
  <div className="container">
  <div className="text-center mb-4">
  <span className="categories-label">التصنيفات</span>

  <h2 className="fw-bold">استكشف حسب الموضوع</h2>

  <p className="text-white">
    اعثر على محتوى مصمم حسب اهتمامك.
  </p>
</div>
  <div className="home-categories-grid">
  {blogdata.categories.map((category) => (
    <Link
      key={category.name}
      to={`/blog/category/${category.name}`}
      className="home-category-card"
    >
      <i className="fa-solid fa-camera"></i>
      <h3>{category.name}</h3>
      <p>{category.count} مقالة</p>
    </Link>
  ))}
</div>
</div>
</section>
<div className="container">
<section className="latest-articles">
<div className="latest-articles-header">
    <div>
      <h2 className="fw-bold">أحدث المقالات</h2>
      <p className="dom mb-0">
        محتوى جديد طازج من المطبعة
      </p>
    </div>

    <Link to="/blog" className="latest-all-btn">
      عرض جميع المقالات
    </Link>
  </div>
  <div className="latest-articles-grid">
  {latestPosts.map((post) => (
    <div key={post.id} className="latest-article-card">
      <Link to={`/blog/${post.slug}`} className="latest-article-link">
  <div className="latest-article-image">
    <img src={post.image} alt={post.title} />
    <span className="latest-category-badge">
  {post.category}
</span>
   </div>
    <div className="latest-article-content">

  <div className="latest-article-meta">
    
    <span>{post.date}</span>
    <span>{post.readTime}</span>
  </div>

  <h3>{post.title}</h3>

  <p>{post.excerpt}</p>
  <div className="latest-article-footer">
  <div className="latest-article-author">
    <img src={post.author.avatar} alt={post.author.name} />

    <div>
      <h6>{post.author.name}</h6>
      <span>{post.author.role}</span>
    </div>
  </div>

  <span className="latest-article-arrow">
    <i className="fa-solid fa-arrow-left"></i>
  </span>
</div>

</div>
 
</Link>

    </div>
  ))}
</div>
</section>
</div>
<section className="newsletter-section">
  <div className="newsletter-card">

    <div className="newsletter-icon">
      <i className="fa-solid fa-envelope"></i>
    </div>

    <h2>
      اشترك في <span>نشرتنا الإخبارية</span>
    </h2>

    <p>
      احصل على نصائح التصوير الحصرية ودروس جديدة مباشرة في بريدك الإلكتروني.
    </p>

    <div className="newsletter-form">
      <input
        type="email"
        placeholder="ادخل بريدك الإلكتروني"
      />
      <button type="button">اشترك الآن</button>
    </div>

    <div className="newsletter-bottom">

  <div className="newsletter-community">
    {latestPosts.map((post) => (
      <img
        key={post.id}
        src={post.author.avatar}
        alt={post.author.name}
      />
    ))}
  </div>

  <span>انضم إلى <strong>+10 آلاف مصور</strong></span>

  <small>بدون إزعاج</small>

  <small>إلغاء الاشتراك في أي وقت</small>

</div>

    

  </div>
</section>

    </div>
  
 
  </>
  )
}