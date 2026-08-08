import { Award, BookOpen, BriefcaseBusiness, CalendarClock, CheckCircle2, ChevronDown, ChevronRight, Clock, Code2, DatabaseZap, GraduationCap, Headphones, Lightbulb, Mail, MapPin, Menu, Network, Phone, ShieldCheck, Sparkles, Star, Target, Users, X } from "lucide-react";
import React, { useEffect, useState } from "react";
import { getSiteContent, submitContactRequest } from "../api/client.js";
import { useLiveStats } from "../realtime/useLiveStats.js";
import { fallbackContent } from "./fallbackContent.js";
import Placement from "../../components/Placement";
const courseIcons = [Code2, GraduationCap, BookOpen, Network, DatabaseZap];
const pageTitles = {
  home: "Home",
  courses: "Courses",
  placements: "Placements",
  about: "About Us",
  testimonials: "Testimonials",
  contact: "Contact",
};

function getRoute() {
  const hashRoute = window.location.hash.replace("#/", "").replace("#", "");
  if (pageTitles[hashRoute]) {
    return hashRoute;
  }

  const pathRoute = window.location.pathname.replace(/^\/+|\/+$/g, "");
  return pageTitles[pathRoute] ? pathRoute : "home";
}

function routePath(route) {
  return route === "home" ? "/" : `/${route}`;
}

function navigateTo(route) {
  window.history.pushState({}, "", routePath(route));
  window.dispatchEvent(new PopStateEvent("popstate"));
}

export function App() {
    const [selectedCategory, setSelectedCategory] = useState("All");

  const categories = [
    "All",
    "Full Stack",
    "Data Science",
    "DevOps",
    "Testing"
  ];
  const [content, setContent] = useState(fallbackContent);
  const [route, setRoute] = useState(getRoute);
  const liveStats = useLiveStats();

  useEffect(() => {
    getSiteContent()
      .then((data) => setContent({ ...fallbackContent, ...data }))
      .catch(() => setContent(fallbackContent));
  }, []);

  useEffect(() => {
    function handleRouteChange() {
      setRoute(getRoute());
      window.scrollTo({ top: 0, behavior: "smooth" });
    }

    window.addEventListener("hashchange", handleRouteChange);
    window.addEventListener("popstate", handleRouteChange);
    return () => {
      window.removeEventListener("hashchange", handleRouteChange);
      window.removeEventListener("popstate", handleRouteChange);
    };
  }, []);

  const safeContent = {
    ...fallbackContent,
    ...content,
    brand: { ...fallbackContent.brand, ...(content.brand || {}) },
    hero: { ...fallbackContent.hero, ...(content.hero || {}) },
    stats: Array.isArray(content.stats) && content.stats.length ? content.stats : fallbackContent.stats,
    courses: Array.isArray(content.courses) && content.courses.length ? content.courses : fallbackContent.courses,
    partners: Array.isArray(content.partners) && content.partners.length ? content.partners : fallbackContent.partners,
    benefits: Array.isArray(content.benefits) && content.benefits.length ? content.benefits : fallbackContent.benefits,
    testimonials:
      Array.isArray(content.testimonials) && content.testimonials.length
        ? content.testimonials
        : fallbackContent.testimonials,
  };
const filteredCourses =
  selectedCategory === "All"
    ? safeContent.courses
    : safeContent.courses.filter(
        (course) => course.category === selectedCategory
      );
  function handleMainClick(event) {
    const interactiveTarget = event.target.closest("a, button, input, select, textarea, form");
    if (interactiveTarget) {
      return;
    }
    navigateTo("contact");
  }

  return (
    <>
      <Header brand={safeContent.brand} route={route} onNavigate={navigateTo} />
      <main onClick={handleMainClick}>
        {route === "home" && <HomePage
    content={safeContent}
    liveStats={liveStats}
    selectedCategory={selectedCategory}
    setSelectedCategory={setSelectedCategory}
    filteredCourses={filteredCourses}
/>}
{route === "courses" && (
  <CoursesPage
    courses={filteredCourses}
    selectedCategory={selectedCategory}
    setSelectedCategory={setSelectedCategory}
  />
)}
        {route === "placements" && <PlacementsPage partners={safeContent.partners} />}
        {route === "about" && <AboutPage benefits={safeContent.benefits} />}
        {route === "testimonials" && <TestimonialsPage testimonials={safeContent.testimonials} />}
        {route === "contact" && <ContactPage content={safeContent} />}
      </main>
      <Footer content={safeContent} />
    </>
  );
}

function Header({ brand, route, onNavigate }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const navItems = [
    ["home", "Home"],
    ["courses", "Courses"],
    ["placements", "Placements"],
    ["about", "About Us"],
    ["testimonials", "Testimonials"],
    ["contact", "Contact"],
  ];

  useEffect(() => {
    setIsMenuOpen(false);
  }, [route]);

  function handleNavClick(event, key) {
    event.preventDefault();
    onNavigate(key);
  }

  return (
    <>
      <header className="site-header">
        <a className="brand" href="/" aria-label={brand.name} onClick={(event) => handleNavClick(event, "home")}>
          <span className="brand-mark">H</span>
          <span>
            <strong>Hire<span>Orbit</span></strong>
            <small>Institute</small>
          </span>
        </a>
        <nav className="desktop-nav" aria-label="Primary navigation">
          {navItems.map(([key, label]) => (
            <a className={route === key ? "active" : ""} href={routePath(key)} key={key} onClick={(event) => handleNavClick(event, key)}>
              {label}{key === "courses" && <ChevronDown size={14} />}
            </a>
          ))}
        </nav>
        <div className="header-actions">
          <a className="phone-link" href={`tel:${brand.phone}`}><Phone size={18} />{brand.phone}</a>
          <a className="primary-btn compact" href="/contact" onClick={(event) => handleNavClick(event, "contact")}>Contact Us</a>
          <button
            className="icon-btn"
            type="button"
            aria-expanded={isMenuOpen}
            aria-label={isMenuOpen ? "Close menu" : "Open menu"}
            onClick={() => setIsMenuOpen((current) => !current)}
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </header>
      <nav className={`mobile-nav ${isMenuOpen ? "open" : ""}`} aria-label="Mobile navigation">
        {navItems.map(([key, label]) => (
          <a className={route === key ? "active" : ""} href={routePath(key)} key={key} onClick={(event) => handleNavClick(event, key)}>{label}</a>
        ))}
        <a className="mobile-call" href={`tel:${brand.phone}`}><Phone size={18} />{brand.phone}</a>
      </nav>
    </>
  );
}

function HomePage({
    content,
    liveStats,
    selectedCategory,
    setSelectedCategory,
    filteredCourses
}) {
  return (
    <>
      <Hero content={content} liveStats={liveStats} />
      <Courses
    courses={filteredCourses}
    compact
    selectedCategory={selectedCategory}
    setSelectedCategory={setSelectedCategory}
/>
      <Placement />
      <Benefits benefits={content.benefits} compact />
      <SocialProof testimonials={content.testimonials} courses={content.courses} compact />
    </>
  );
}

function PageHero({ title, highlight, subtitle }) {
  const parts = title.split(highlight);
  return (
    <section className="page-hero">
      <h1>{parts[0]}<span>{highlight}</span>{parts[1]}</h1>
      <p>{subtitle}</p>
      <a className="primary-btn" href="/contact">Contact Us <ChevronRight size={18} /></a>
    </section>
  );
}

function CoursesPage({
  courses,
  selectedCategory,
  setSelectedCategory,
}) {
  return (
    <>
      <PageHero title="Explore Our Courses" highlight="Courses" subtitle="Choose a job-ready path and talk to our team for batch details." />
      <Courses
  courses={filteredCourses}
  selectedCategory={selectedCategory}
  setSelectedCategory={setSelectedCategory}
/>
    </>
  );
}

function PlacementsPage({ partners }) {
  return (
    <>
      <PageHero title="Placement Support" highlight="Placement" subtitle="Resume help, mock interviews, aptitude training, and hiring partner connects." />
      <Placement />
    </>
  );
}

function AboutPage({ benefits }) {
  return (
    <>
      <PageHero title="About HireOrbit Institute" highlight="HireOrbit Institute" subtitle="Industry-focused training built around practical skills and career support." />
      <Benefits benefits={benefits} />
    </>
  );
}

function TestimonialsPage({ testimonials }) {
  return (
    <>
      <PageHero title="Student Success Stories" highlight="Success" subtitle="Real feedback from learners who trained with HireOrbit." />
      <section className="section">
        <div className="testimonial-grid page-testimonials">
          {testimonials.map((item) => (
            <article className="testimonial" key={item.name}>
              <span className="quote">"</span>
              <p>{item.quote}</p>
              <strong>{item.name}</strong>
              <small>{item.role}</small>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}

function ContactPage({ content }) {
  return (
    <>
      <PageHero title="Contact HireOrbit" highlight="Contact" subtitle="Send your details and our counsellor will call you back." />
      <section className="section contact-page-grid">
        <div className="contact-info-panel">
          <h2>Contact Us</h2>
          <span><Phone size={18} />{content.brand.phone}</span>
          <span><Mail size={18} />{content.brand.email}</span>
          <span><MapPin size={18} />{content.brand.address}</span>
          <p>Reach us for course details, batch timing, fee structure, and placement support. You can also send a course enquiry using the form.</p>
        </div>
        <ContactForm courses={content.courses} />
      </section>
    </>
  );
}

function Hero({ content, liveStats }) {
  return (
    <section className="hero" id="home">
      <div className="hero-copy">
        <h1>
          <span>Launch Your IT Career</span>
          <span>With Industry Experts.</span>
          <span className="orange-text">Your Success</span>
          <span>is Our Mission.</span>
        </h1>
        <p>{content.hero.subheadline}</p>
        <div className="hero-actions">
          <a className="primary-btn" href="/courses">Explore Courses <ChevronRight size={18} /></a>
          <a className="ghost-btn" href="/contact">Contact Us</a>
        </div>
      </div>
      <div className="hero-visual" aria-label="Placement promise">
        <div className="mentor-portrait">
          <div className="portrait-glow" />
          <img className="hero-person" src="./hero-person.png" alt="HireOrbit career mentor" />
        </div>
        <div className="placement-badge">
          <Star fill="currentColor" size={28} />
          <strong>{content.hero.badge}</strong>
          <small>No job, no full payment</small>
        </div>
        <div className="hero-list">
          <span><Star fill="currentColor" />Placement-Focused Training</span>
          <span><GraduationCap />Expert Trainers & Mentors</span>
          <span><Lightbulb />Industry Oriented Training</span>
          <span><Target />100% Placement Assistance</span>
        </div>
      </div>
      <div className="stats-strip">
        {content.stats.slice(0, 5).map((stat) => (
          <div className="stat" key={stat.label}>
            <ShieldCheck size={24} />
            <strong>{stat.value}</strong>
            <span>{stat.label}</span>
          </div>
        ))}
      </div>
      <div className="live-chip">
        <Headphones size={18} />
        <span>{liveStats.connected ? `${liveStats.activeCounsellors} counsellors online` : "Live support ready"}</span>
      </div>
    </section>
  );
}

function Courses({
    courses,
    compact = false,
    selectedCategory,
    setSelectedCategory
}) {
  const categories = [
  { label: "All Courses", value: "All" },
  { label: "Full Stack Development", value: "Full Stack" },
  { label: "Data Science & AI", value: "Data Science" },
  { label: "DevOps & Cloud", value: "DevOps" },
  { label: "Testing", value: "Testing" },
];
  return (
    <section className={`section ${compact ? "compact-section" : ""}`} id="courses">
      <SectionTitle title="Top In-Demand Courses" highlight="Courses" subtitle="Industry-focused training to make you job-ready" />

<div className="tabs">
    {categories.map((tab) => (
        <button
            key={tab.value}
            className={selectedCategory === tab.value ? "active" : ""}
            onClick={() => setSelectedCategory(tab.value)}
        >
            {tab.label}
        </button>
    ))}
</div>
      <div className="course-grid">
        {courses.map((course, index) => {
          const Icon = courseIcons[index % courseIcons.length];
          const topics = Array.isArray(course.topics) ? course.topics : [];
          return (
            <article className={`course-card course-${course.accent}`} key={course.title}>
              <div className={`course-icon ${course.accent}`}><Icon size={30} /></div>
              <h3>{course.title}</h3>
              <ul>
                {topics.map((topic) => <li key={topic}>{topic}</li>)}
              </ul>
              <footer>
                <span><Clock size={16} />{course.duration}</span>
                <a href="/contact">Contact Us <ChevronRight size={15} /></a>
              </footer>
            </article>
          );
        })}
      </div>
    </section>
  );
}

// function Placement({ partners }) {
//   return (
//     <section className="placement-band" id="placements">
//       <div className="student-visual">
//         <CheckCircle2 size={54} />
//       </div>
//       <div>
//         <h2>We Don&apos;t Just Train,<br />We Get You Hired!</h2>
//         {["Resume & Profile Building", "Mock Interviews", "Aptitude & Soft Skills Training", "End to End Placement Support"].map((item) => (
//           <p className="check-line" key={item}><CheckCircle2 size={18} />{item}</p>
//         ))}
//         <a className="outline-orange" href="/contact">Contact Placement Team <ChevronRight size={16} /></a>
//       </div>
//       <div className="partners">
//         <h3>Our Placement Partners</h3>
//         <div className="partner-grid">
//           {partners.map((partner) => <span key={partner}>{partner}</span>)}
//         </div>
//       </div>
//     </section>
//   );
// }

function Benefits({ benefits, compact = false }) {
  const icons = [Users, BriefcaseBusiness, BookOpen, CalendarClock, Award, ShieldCheck];
  return (
    <section className={`section tight ${compact ? "compact-section" : ""}`} id="about-us">
      <SectionTitle title="Why Choose HireOrbit Institute?" highlight="HireOrbit Institute" subtitle="Here's what makes us the best choice for your career" />
      <div className="benefit-row">
        {benefits.map((benefit, index) => {
          const Icon = icons[index % icons.length];
          return <div className="benefit" key={benefit}><Icon size={26} /><span>{benefit}</span></div>;
        })}
      </div>
    </section>
  );
}

function SocialProof({ testimonials, courses, compact = false }) {
  return (
    <section className={`section proof-grid ${compact ? "compact-section" : ""}`} id="testimonials">
      <div>
        <SectionTitle title="What Our Students Say" highlight="Students" subtitle="Real stories from successful learners" align="left" />
        <div className="testimonial-grid">
          {testimonials.map((item) => (
            <article className="testimonial" key={item.name}>
              <span className="quote">"</span>
              <p>{item.quote}</p>
              <strong>{item.name}</strong>
              <small>{item.role}</small>
            </article>
          ))}
        </div>
      </div>
      {compact ? <a className="primary-btn proof-contact" href="/contact">Contact Our Team <ChevronRight size={18} /></a> : <ContactForm courses={courses} />}
    </section>
  );
}

function ContactForm({ courses }) {
  const [status, setStatus] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const emptyForm = { name: "", phone: "", email: "", course: "Full Stack Development", message: "", website: "" };
  const [form, setForm] = useState(emptyForm);

  function validateForm() {
    const name = form.name.trim();
    const phone = form.phone.trim();
    const enquiry = form.message.trim();
    if (!/^[A-Za-z][A-Za-z .'-]{1,79}$/.test(name)) {
      return "Enter a valid name using letters only.";
    }
    if (!/^(\+91)?[6-9]\d{9}$/.test(phone.replace(/[\s()-]/g, ""))) {
      return "Enter a valid 10 digit Indian phone number.";
    }
    if (enquiry.length < 10 || enquiry.length > 1000) {
      return "Enquiry must be between 10 and 1000 characters.";
    }
    if (/https?:\/\/|<\s*script|<\/?\w+[^>]*>/i.test(enquiry)) {
      return "Links and HTML are not allowed in enquiry.";
    }
    return "";
  }

  async function handleSubmit(event) {
    event.preventDefault();
    const validationError = validateForm();
    if (validationError) {
      setStatus(validationError);
      return;
    }
    setStatus("Sending...");
    setIsSubmitting(true);
    try {
      const response = await submitContactRequest({
        ...form,
        name: form.name.trim(),
        phone: form.phone.trim(),
        email: form.email.trim(),
        message: form.message.trim(),
      });
      setStatus(response.message);
      setForm(emptyForm);
    } catch (error) {
      setStatus(error.message);
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <form className="contact-form" id="contact-form" onSubmit={handleSubmit}>
      <h2>Enquiry Form</h2>
      <p>Select your course and send your enquiry. Our counsellor will call you back.</p>
      <div className="form-grid">
        <label>
          <span>Your Name</span>
          <input autoComplete="name" maxLength={80} minLength={2} pattern="[A-Za-z][A-Za-z .'\-]*" required placeholder="Your Name" value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} />
        </label>
        <label>
          <span>Phone Number</span>
          <input autoComplete="tel" inputMode="tel" maxLength={15} pattern="(\+91)?[6-9][0-9]{9}" required placeholder="Phone Number" value={form.phone} onChange={(event) => setForm({ ...form, phone: event.target.value })} />
        </label>
        <label>
          <span>Email Address</span>
          <input autoComplete="email" maxLength={254} type="email" placeholder="Email Address" value={form.email} onChange={(event) => setForm({ ...form, email: event.target.value })} />
        </label>
        <label>
          <span>Course</span>
          <select value={form.course} onChange={(event) => setForm({ ...form, course: event.target.value })}>
          {courses.map((course) => <option key={course.title}>{course.title}</option>)}
          </select>
        </label>
        <label className="enquiry-field">
          <span>Enquiry</span>
          <textarea
            maxLength={1000}
            minLength={10}
            placeholder="Write your enquiry here"
            required
            rows={4}
            value={form.message}
            onChange={(event) => setForm({ ...form, message: event.target.value })}
          />
        </label>
        <label className="honeypot-field" aria-hidden="true">
          <span>Website</span>
          <input autoComplete="off" tabIndex="-1" value={form.website} onChange={(event) => setForm({ ...form, website: event.target.value })} />
        </label>
      </div>
      <button className="primary-btn" disabled={isSubmitting} type="submit">
        {isSubmitting ? "Sending..." : "Send Enquiry"} <ChevronRight size={18} />
      </button>
      {status && <span className="form-status" role="status">{status}</span>}
    </form>
  );
}

function Footer({ content }) {
  return (
    <footer className="footer" id="contact">
      <div>
        <a className="brand" href="/">
          <span className="brand-mark">H</span>
          <span><strong>Hire<span>Orbit</span></strong><small>Institute</small></span>
        </a>
        <p>Career-focused training with placement support and practical project learning.</p>
      </div>
      <div>
        <h3>Courses</h3>
        {content.courses.slice(0, 5).map((course) => <a href="/courses" key={course.title}>{course.title}</a>)}
      </div>
      <div>
        <h3>Contact Info</h3>
        <span><Phone size={16} />{content.brand.phone}</span>
        <span><Mail size={16} />{content.brand.email}</span>
        <span><MapPin size={16} />{content.brand.address}</span>
      </div>
    </footer>
  );
}

function SectionTitle({ title, highlight, subtitle, align = "center" }) {
  const parts = title.split(highlight);
  return (
    <div className={`section-title ${align}`}>
      <h2>{parts[0]}<span>{highlight}</span>{parts[1]}</h2>
      <p>{subtitle}</p>
    </div>
  );
}
