import "./Footer.css";
import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">

        <div className="footer-brand">
          <div className="footer-logo">
  <img src="/src/assets/logo.png" alt="عدسة" />
  <div>
    <h2>عدسة</h2>
    <span>عالم التصوير الفوتوغرافي</span>
  </div>
</div>

<p className="footer-description">
  مدونة متخصصة في فن التصوير الفوتوغرافي.
  نشارك معكم أسرار المحترفين ونصائح عملية لتطوير مهارتكم.
</p>
<div className="footer-social">
  <a href="#"><i className="fa-brands fa-youtube"></i></a>
  <a href="#"><i className="fa-brands fa-linkedin-in"></i></a>
  <a href="#"><i className="fa-brands fa-github"></i></a>
  <a href="#"><i className="fa-brands fa-x-twitter"></i></a>
</div>
        </div>

        <div className="footer-explore">
          <h3>استكشف</h3>

<ul>
  <li><a href="/">الرئيسية</a></li>
  <li><a href="/blog">المدونة</a></li>
  <li><a href="#">من نحن</a></li>
</ul>
        </div>

        <div className="footer-categories">
          <h3>التصنيفات</h3>

<ul>
  <li><Link to="/blog/category/إضاءة">إضاءة</Link></li>
  <li><Link to="/blog/category/بورتريه">بورتريه</Link></li>
  <li><Link to="/blog/category/مناظر طبيعية">مناظر طبيعية</Link></li>
  <li><Link to="/blog/category/تقنيات">تقنيات</Link></li>
</ul>
        </div>

        <div className="footer-newsletter">
          <h3>ابقَ على اطلاع</h3>

<p>
  اشترك للحصول على أحدث المقالات والتحديثات.
</p>

<form className="footer-form">
  <input
    type="email"
    placeholder="أدخل بريدك الإلكتروني"
  />

  <button type="submit">اشترك</button>
</form>
        </div>

      </div>

      <div className="footer-bottom">
        <div className="footer-copyright">
  <p>© 2026 عدسة. جميع الحقوق محفوظة.</p>
</div>

<div className="footer-legal">
  <a href="#">سياسة الخصوصية</a>
  <a href="#">شروط الخدمة</a>
</div>
      </div>
    </footer>
  );
}