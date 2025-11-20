const categories = [
  {
    name: "Development",
    img: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=72&h=72&fit=crop&crop=center",
  },
  {
    name: "Business",
    img: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=72&h=72&fit=crop&crop=center",
  },
  {
    name: "IT & Software",
    img: "https://images.unsplash.com/photo-1547658719-da2b51169166?w=72&h=72&fit=crop&crop=center",
  },
  {
    name: "Design",
    img: "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=72&h=72&fit=crop&crop=center",
  },
  {
    name: "Marketing",
    img: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=72&h=72&fit=crop&crop=center",
  },
  {
    name: "Data Science",
    img: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=72&h=72&fit=crop&crop=center",
  },
  {
    name: "Photography",
    img: "https://images.unsplash.com/photo-1554048612-b6a482bc67e5?w=72&h=72&fit=crop&crop=center",
  },
  {
    name: "Music",
    img: "https://images.unsplash.com/photo-1511379938547-c1f69419868d?w=72&h=72&fit=crop&crop=center",
  },
];

// Hero section data
const heroData = {
  title: "Learning that gets you",
  subtitle: "Skills for your present (and your future). Get started with us.",
  image:
    "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=600&h=400&fit=crop&crop=center",
  ctaText: "Explore Courses",
};

const featuredCourses = [
  {
    title: "The Complete JavaScript Course 2024: From Zero to Expert!",
    author: "Jonas Schmedtmann",
    rating: 4.7,
    reviews: "(158,306)",
    price: "$94.99",
    discountPrice: "$12.99",
    img: "https://images.unsplash.com/photo-1627398242454-45a1465c2479?w=220&h=140&fit=crop&crop=center",
    bestseller: true,
  },
  {
    title: "Python for Data Science and Machine Learning Bootcamp",
    author: "Jose Portilla",
    rating: 4.6,
    reviews: "(124,890)",
    price: "$84.99",
    discountPrice: "$13.99",
    img: "https://images.unsplash.com/photo-1526379879527-8559ecfcaec0?w=220&h=140&fit=crop&crop=center",
    bestseller: true,
  },
  {
    title: "Ultimate Adobe Photoshop Training: From Beginner to Pro",
    author: "Daniel Walter Scott",
    rating: 4.7,
    reviews: "(98,452)",
    price: "$89.99",
    discountPrice: "$14.99",
    img: "https://images.unsplash.com/photo-1545235617-9465d2a55698?w=220&h=140&fit=crop&crop=center",
    bestseller: false,
  },
  {
    title: "The Complete Digital Marketing Course - 12 Courses in 1",
    author: "Rob Percival",
    rating: 4.5,
    reviews: "(87,234)",
    price: "$94.99",
    discountPrice: "$15.99",
    img: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=220&h=140&fit=crop&crop=center",
    bestseller: true,
  },
  {
    title: "React - The Complete Guide (incl Hooks, React Router, Redux)",
    author: "Maximilian Schwarzmüller",
    rating: 4.7,
    reviews: "(142,673)",
    price: "$89.99",
    discountPrice: "$12.99",
    img: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=220&h=140&fit=crop&crop=center",
    bestseller: true,
  },
  {
    title: "The Complete Financial Analyst Course 2024",
    author: "365 Careers",
    rating: 4.6,
    reviews: "(76,543)",
    price: "$84.99",
    discountPrice: "$16.99",
    img: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=220&h=140&fit=crop&crop=center",
    bestseller: false,
  },
];

const studentsViewing = [
  {
    title: "Machine Learning A-Z: Hands-On Python & R In Data Science",
    author: "Kirill Eremenko",
    rating: 4.5,
    reviews: "(203,456)",
    price: "$94.99",
    discountPrice: "$13.99",
    img: "https://images.unsplash.com/photo-1555949963-aa79dcee981c?w=220&h=140&fit=crop&crop=center",
    bestseller: true,
  },
  {
    title: "The Complete Web Developer Course 3.0",
    author: "Rob Percival",
    rating: 4.4,
    reviews: "(98,765)",
    price: "$79.99",
    discountPrice: "$11.99",
    img: "https://images.unsplash.com/photo-1547658719-da2b51169166?w=220&h=140&fit=crop&crop=center",
    bestseller: true,
  },
  {
    title: "AWS Certified Solutions Architect - Associate 2024",
    author: "Stephane Maarek",
    rating: 4.7,
    reviews: "(145,678)",
    price: "$84.99",
    discountPrice: "$14.99",
    img: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=220&h=140&fit=crop&crop=center",
    bestseller: true,
  },
  {
    title: "The Complete iOS App Development Bootcamp",
    author: "Dr. Angela Yu",
    rating: 4.8,
    reviews: "(112,345)",
    price: "$99.99",
    discountPrice: "$12.99",
    img: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=220&h=140&fit=crop&crop=center",
    bestseller: true,
  },
  {
    title: "Complete Python Bootcamp: Go from zero to hero in Python 3",
    author: "Jose Portilla",
    rating: 4.6,
    reviews: "(452,901)",
    price: "$79.99",
    discountPrice: "$11.99",
    img: "https://images.unsplash.com/photo-1526379879527-8559ecfcaec0?w=220&h=140&fit=crop&crop=center",
    bestseller: true,
  },
  {
    title: "Ultimate Adobe Illustrator Training: From Beginner to Pro",
    author: "Daniel Walter Scott",
    rating: 4.7,
    reviews: "(67,890)",
    price: "$89.99",
    discountPrice: "$15.99",
    img: "https://images.unsplash.com/photo-1581291518857-4e27b48ff24e?w=220&h=140&fit=crop&crop=center",
    bestseller: false,
  },
];

const topics = [
  {
    title: "Web Development",
    img: "https://images.unsplash.com/photo-1627398242454-45a1465c2479?w=200&h=120&fit=crop&crop=center",
    description: "HTML, CSS, JavaScript, React",
    courses: "2,450 courses",
  },
  {
    title: "Data Science",
    img: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=200&h=120&fit=crop&crop=center",
    description: "Python, Machine Learning, AI",
    courses: "1,890 courses",
  },
  {
    title: "Photography",
    img: "https://images.unsplash.com/photo-1554048612-b6a482bc67e5?w=200&h=120&fit=crop&crop=center",
    description: "Digital Photography, Photoshop",
    courses: "980 courses",
  },
  {
    title: "Business",
    img: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=200&h=120&fit=crop&crop=center",
    description: "Finance, Entrepreneurship, Management",
    courses: "3,120 courses",
  },
  {
    title: "Music",
    img: "https://images.unsplash.com/photo-1511379938547-c1f69419868d?w=200&h=120&fit=crop&crop=center",
    description: "Guitar, Piano, Music Production",
    courses: "760 courses",
  },
  {
    title: "Health & Fitness",
    img: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=200&h=120&fit=crop&crop=center",
    description: "Yoga, Nutrition, Workout",
    courses: "1,340 courses",
  },
];

const companies = [
  {
    name: "Apple",
    img: "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTIwIiBoZWlnaHQ9IjQwIiB2aWV3Qm94PSIwIDAgMTIwIDQwIiBmaWxsPSJub25lIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciPgo8cmVjdCB3aWR0aD0iMTIwIiBoZWlnaHQ9IjQwIiBmaWxsPSIjRkZGRkZGIi8+CjxwYXRoIGQ9Ik05NSAyMEM5NSAxNi4xMzA0IDk4LjEzMDQgMTMgMTAyIDEzQzEwNS44Njk2IDEzIDEwOSAxNi4xMzA0IDEwOSAyMEMxMDkgMjMuODY5NiAxMDUuODY5NiAyNyAxMDIgMjdDOTguMTMwNCAyNyA5NSAyMy44Njk2IDk1IDIwWiIgZmlsbD0iIzAwMDAwMCIvPgo8cGF0aCBkPSJNMTAyIDI0VjE2SDEwM1YyNEgxMDJaIiBmaWxsPSIjMDAwMDAwIi8+Cjx0ZXh0IHg9IjEwIiB5PSIyNSIgZm9udC1mYW1pbHk9IkFyaWFsLCBzYW5zLXNlcmlmIiBmb250LXNpemU9IjE0IiBmaWxsPSIjMDAwMDAwIj5BcHBsZTwvdGV4dD4KPC9zdmc+",
  },
  {
    name: "Google",
    img: "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTIwIiBoZWlnaHQ9IjQwIiB2aWV3Qm94PSIwIDAgMTIwIDQwIiBmaWxsPSJub25lIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciPgo8cmVjdCB3aWR0aD0iMTIwIiBoZWlnaHQ9IjQwIiBmaWxsPSIjRkZGRkZGIi8+CjxjaXJjbGUgY3g9IjEwIiBjeT0iMjAiIHI9IjgiIGZpbGw9IiNFODRCMzYiLz4KPGNpcmNsZSBjeD0iMjAiIGN5PSIyMCIgcj0iOCIgZmlsbD0iIzM0QTg1MyIvPgo8Y2lyY2xlIGN4PSIzMCIgY3k9IjIwIiByPSI4IiBmaWxsPSIjNDI4NUY0Ii8+CjxjaXJjbGUgY3g9IjIwIiBjeT0iMjgiIHI9IjgiIGZpbGw9IiNGQkJCMDAiLz4KPHRleHQgeD0iNDUiIHk9IjI1IiBmb250LWZhbWlseT0iQXJpYWwsIHNhbnMtc2VyaWYiIGZvbnQtc2l6ZT0iMTQiIGZpbGw9IiMzNDNENTAiPkdvb2dsZTwvdGV4dD4KPC9zdmc+",
  },
  {
    name: "Netflix",
    img: "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTIwIiBoZWlnaHQ9IjQwIiB2aWV3Qm94PSIwIDAgMTIwIDQwIiBmaWxsPSJub25lIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciPgo8cmVjdCB3aWR0aD0iMTIwIiBoZWlnaHQ9IjQwIiBmaWxsPSIjRTUwMDEyIi8+CjxwYXRoIGQ9Ik0zMCAxMlYyOEgzMlYxMkgzMFpNNDAgMTJWMjhINDJWMTJINDBaIiBmaWxsPSJ3aGl0ZSIvPgo8dGV4dCB4PSI1MCIgeT0iMjUiIGZvbnQtZmFtaWx5PSJBcmlhbCwgc2Fucy1zZXJpZiIgZm9udC1zaXplPSIxNCIgZmlsbD0id2hpdGUiPk5ldGZsaXg8L3RleHQ+Cjwvc3ZnPg==",
  },
  {
    name: "Adobe",
    img: "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTIwIiBoZWlnaHQ9IjQwIiB2aWV3Qm94PSIwIDAgMTIwIDQwIiBmaWxsPSJub25lIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciPgo8cmVjdCB3aWR0aD0iMTIwIiBoZWlnaHQ9IjQwIiBmaWxsPSIjRjYwMDAwIi8+CjxwYXRoIGQ9Ik0xNSAxNkgxOVYyNEgxNVYxNlpNMjUgMTZIMjlWMjRIMjVWMTZaIiBmaWxsPSJ3aGl0ZSIvPgo8dGV4dCB4PSIzNSIgeT0iMjUiIGZvbnQtZmFtaWx5PSJBcmlhbCwgc2Fucy1zZXJpZiIgZm9udC1zaXplPSIxNCIgZmlsbD0id2hpdGUiPkFkb2JlPC90ZXh0Pgo8L3N2Zz4=",
  },
  {
    name: "Microsoft",
    img: "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTIwIiBoZWlnaHQ9IjQwIiB2aWV3Qm94PSIwIDAgMTIwIDQwIiBmaWxsPSJub25lIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciPgo8cmVjdCB3aWR0aD0iMTIwIiBoZWlnaHQ9IjQwIiBmaWxsPSIjRkZGRkZGIi8+CjxyZWN0IHg9IjEwIiB5PSIxMiIgd2lkdGg9IjgiIGhlaWdodD0iOCIgZmlsbD0iI0YyNTAyMiIvPgo8cmVjdCB4PSIyMCIgeT0iMTIiIHdpZHRoPSI4IiBoZWlnaHQ9IjgiIGZpbGw9IiMwMDc4QzYiLz4KPHJlY3QgeD0iMTAiIHk9IjIyIiB3aWR0aD0iOCIgaGVpZ2h0PSI4IiBmaWxsPSIjMjFCODcyIi8+CjxyZWN0IHg9IjIwIiB5PSIyMiIgd2lkdGg9IjgiIGhlaWdodD0iOCIgZmlsbD0iI0ZGQkUwMCIvPgo8dGV4dCB4PSIzNSIgeT0iMjUiIGZvbnQtZmFtaWx5PSJBcmlhbCwgc2Fucy1zZXJpZiIgZm9udC1zaXplPSIxNCIgZmlsbD0iIzAwMDAwMCI+TWljcm9zb2Z0PC90ZXh0Pgo8L3N2Zz4=",
  },
  {
    name: "IBM",
    img: "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTIwIiBoZWlnaHQ9IjQwIiB2aWV3Qm94PSIwIDAgMTIwIDQwIiBmaWxsPSJub25lIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciPgo8cmVjdCB3aWR0aD0iMTIwIiBoZWlnaHQ9IjQwIiBmaWxsPSIjRkZGRkZGIi8+CjxwYXRoIGQ9Ik0xNSAxNkgxOVYyNEgxNVYxNlpNMjUgMTZIMjlWMjRIMjVWMTZaIiBmaWxsPSIjMDA2OEE0Ii8+Cjx0ZXh0IHg9IjM1IiB5PSIyNSIgZm9udC1mYW1pbHk9IkFyaWFsLCBzYW5zLXNlcmlmIiBmb250LXNpemU9IjE0IiBmaWxsPSIjMDA2OEE0Ij5JQk08L3RleHQ+Cjwvc3ZnPg==",
  },
  {
    name: "Spotify",
    img: "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTIwIiBoZWlnaHQ9IjQwIiB2aWV3Qm94PSIwIDAgMTIwIDQwIiBmaWxsPSJub25lIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciPgo8cmVjdCB3aWR0aD0iMTIwIiBoZWlnaHQ9IjQwIiBmaWxsPSIjMDBENzUwIi8+CjxjaXJjbGUgY3g9IjE1IiBjeT0iMjAiIHI9IjYiIGZpbGw9IndoaXRlIi8+CjxwYXRoIGQ9Ik0xOSAxOEwyNSAyMEwxOSAyMlYxOFoiIGZpbGw9IiMwMEQ3NTAiLz4KPHRleHQgeD0iMzUiIHk9IjI1IiBmb250LWZhbWlseT0iQXJpYWwsIHNhbnMtc2VyaWYiIGZvbnQtc2l6ZT0iMTQiIGZpbGw9IndoaXRlIj5TcG90aWZ5PC90ZXh0Pgo8L3N2Zz4=",
  },
  {
    name: "Meta",
    img: "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTIwIiBoZWlnaHQ9IjQwIiB2aWV3Qm94PSIwIDAgMTIwIDQwIiBmaWxsPSJub25lIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciPgo8cmVjdCB3aWR0aD0iMTIwIiBoZWlnaHQ9IjQwIiBmaWxsPSIjMDA1N0E4Ii8+CjxwYXRoIGQ9Ik0yMCAxNkgyNFYyNEgyMFYxNlpNMzAgMTZIMzRWMjRIMzBWMTZaIiBmaWxsPSJ3aGl0ZSIvPgo8dGV4dCB4PSI0MCIgeT0iMjUiIGZvbnQtZmFtaWx5PSJBcmlhbCwgc2Fucy1zZXJpZiIgZm9udC1zaXplPSIxNCIgZmlsbD0id2hpdGUiPk1ldGE8L3RleHQ+Cjwvc3ZnPg==",
  },
];

function renderHero() {
  const heroSection = document.getElementById("hero-section");
  if (heroSection) {
    heroSection.innerHTML = `
      <div class="hero-content">
        <h1>${heroData.title}</h1>
        <p>${heroData.subtitle}</p>
        <button class="hero-cta">${heroData.ctaText}</button>
      </div>
      <div class="hero-image">
        <img src="${heroData.image}" alt="Students learning together" />
      </div>
    `;
  }
}

const categorySection = document.getElementById("category-section");
if (categorySection) {
  categories.forEach((cat) => {
    const div = document.createElement("div");
    div.className = "category-card";
    div.innerHTML = `
      <div class="category-image">
        <img src="${cat.img}" alt="${cat.name}" />
      </div>
      <h3>${cat.name}</h3>
    `;
    categorySection.appendChild(div);
  });
}

function renderCourses(sectionId, courses) {
  const section = document.getElementById(sectionId);
  if (!section) return;

  courses.forEach((course) => {
    const div = document.createElement("div");
    div.className = "course-card";

    const bestsellerBadge = course.bestseller
      ? '<div class="bestseller-badge">Bestseller</div>'
      : "";

    div.innerHTML = `
      <div class="course-image">
        <img src="${course.img}" alt="${course.title}" />
        ${bestsellerBadge}
      </div>
      <div class="course-details">
        <div class="course-title">${course.title}</div>
        <div class="author">${course.author}</div>
        <div class="rating">
          <span class="rating-value">${course.rating}</span>
          <span class="stars">⭐⭐⭐⭐⭐</span>
          <span class="reviews">${course.reviews}</span>
        </div>
        <div class="price">
          <span class="current-price">${course.discountPrice}</span>
          <span class="original-price">${course.price}</span>
        </div>
      </div>
    `;
    section.appendChild(div);
  });
}

document.addEventListener("DOMContentLoaded", function () {
  renderHero();

  renderCourses("featured-courses-section", featuredCourses);

  renderCourses("students-viewing-section", studentsViewing);

  const topicsSection = document.getElementById("featured-topics-section");
  if (topicsSection) {
    topics.forEach((topic) => {
      const div = document.createElement("div");
      div.className = "topic-card";
      div.innerHTML = `
        <img src="${topic.img}" alt="${topic.title}" />
        <h3>${topic.title}</h3>
        <p>${topic.description}</p>
        <span class="course-count">${topic.courses}</span>
      `;
      topicsSection.appendChild(div);
    });
  }

  const companiesSection = document.getElementById("trusted-companies-section");
  if (companiesSection) {
    companies.forEach((company) => {
      const div = document.createElement("div");
      div.className = "company-logo";
      div.innerHTML = `
        <img src="${company.img}" alt="${company.name}" />
      `;
      companiesSection.appendChild(div);
    });
  }
});

const searchForm = document.querySelector(".search-form");
if (searchForm) {
  searchForm.addEventListener("submit", function (e) {
    e.preventDefault();
    const searchInput = this.querySelector(".search-input");
    if (searchInput.value.trim() !== "") {
      alert(`Searching for: ${searchInput.value}`);
    }
  });
}

document.addEventListener("DOMContentLoaded", function () {
  const courseCards = document.querySelectorAll(".course-card");
  courseCards.forEach((card) => {
    card.addEventListener("mouseenter", function () {
      this.style.transform = "translateY(-5px)";
      this.style.boxShadow = "0 10px 20px rgba(0,0,0,0.1)";
    });

    card.addEventListener("mouseleave", function () {
      this.style.transform = "translateY(0)";
      this.style.boxShadow = "0 2px 4px rgba(0,0,0,0.1)";
    });
  });

  const categoryCards = document.querySelectorAll(".category-card");
  categoryCards.forEach((card) => {
    card.addEventListener("mouseenter", function () {
      this.style.backgroundColor = "#f7f9fa";
    });

    card.addEventListener("mouseleave", function () {
      this.style.backgroundColor = "#fff";
    });
  });

  const heroCta = document.querySelector(".hero-cta");
  if (heroCta) {
    heroCta.addEventListener("click", function () {
      document.getElementById("featured-courses-section").scrollIntoView({
        behavior: "smooth",
      });
    });
  }
});
