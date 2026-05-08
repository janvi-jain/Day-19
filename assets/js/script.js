
const blogs = [

  {
    title: "Why Minimal UI Looks So Premium",
    category: "Design",
    image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=1200&auto=format&fit=crop",
    desc: "Minimal layouts make websites clean, modern and aesthetic.",
    author: "Janvi"
  },

  {
    title: "JavaScript Tips Every Developer Should Know",
    category: "Technology",
    image: "https://images.unsplash.com/photo-1515879218367-8466d910aaa4?q=80&w=1200&auto=format&fit=crop",
    desc: "Useful JavaScript tricks to improve your frontend skills quickly.",
    author: "Alex"
  },

  {
    title: "How To Stay Productive As A Developer",
    category: "Lifestyle",
    image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=1200&auto=format&fit=crop",
    desc: "Simple habits that help developers stay focused and creative.",
    author: "Sophia"
  },

  {
    title: "Bootstrap Components That Save Time",
    category: "Technology",
    image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=1200&auto=format&fit=crop",
    desc: "Best Bootstrap components that instantly improve UI design.",
    author: "Ryan"
  }

];


const blogContainer = document.getElementById("blogContainer");
const searchInput = document.getElementById("searchInput");


function renderBlogs(items) {

  blogContainer.innerHTML = "";

  items.forEach(blog => {

    blogContainer.innerHTML += `

          <div class="col-md-6 col-lg-4">

            <div class="card blog-card rounded-5 h-100 shadow-sm bg-white">

              <div class="overflow-hidden">

                <img src="${blog.image}" class="blog-img w-100">

              </div>

              <div class="card-body p-4 d-flex flex-column">

                <div class="d-flex justify-content-between align-items-center mb-3">

                  <span class="badge bg-dark px-3 py-2 rounded-pill">
                    ${blog.category}
                  </span>

                  <i class="bi bi-bookmark-heart fs-5"></i>

                </div>

                <h4 class="fw-bold mb-3">
                  ${blog.title}
                </h4>

                <p class="text-secondary flex-grow-1">
                  ${blog.desc}
                </p>

                <div class="d-flex justify-content-between align-items-center mt-3">

                  <div class="d-flex align-items-center gap-2">

                    <div
                      class="bg-dark text-white rounded-circle d-flex justify-content-center align-items-center fw-bold"
                      style="width:45px;height:45px;"
                    >

                      ${blog.author[0]}

                    </div>

                    <span class="fw-semibold">
                      ${blog.author}
                    </span>

                  </div>

                  <button class="btn btn-dark rounded-pill px-3">
                    Read
                  </button>

                </div>

              </div>

            </div>

          </div>

        `;
  });
}


renderBlogs(blogs);


searchInput.addEventListener("input", () => {

  const value = searchInput.value.toLowerCase();

  const filteredBlogs = blogs.filter(blog =>
    blog.title.toLowerCase().includes(value)
  );

  renderBlogs(filteredBlogs);

});
