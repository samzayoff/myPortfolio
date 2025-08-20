import './blog.css';

function Blog() {
  return (
    <>
      <section className="blog">
        <h1 className="blog-heading">My Blog</h1>
        <div className="blog-grid">

          <article className="blog-card">
            <img src="https://media.geeksforgeeks.org/wp-content/cdn-uploads/20221222184908/web-development1.png" alt="Blog 1" />
            <div className="blog-content">
              <h2>How I Started Web Development</h2>
              <p>Sharing my journey from zero to building real-world projects, and the challenges I faced along the way.</p>
              <a href="https://www.geeksforgeeks.org/blogs/can-start-learn-web-development/" className="read-more">Read More →</a>
            </div>
          </article>

          <article className="blog-card">
            <img src="https://mattermost.com/wp-content/uploads/2022/05/01_5_Awesome_Tools@2x.webp" alt="Blog 2" />
            <div className="blog-content">
              <h2>Top 5 Tools I Use as a Developer</h2>
              <p>From VS Code extensions to productivity hacks, here are my must-have tools for coding efficiently.</p>
              <a href="https://dev.to/sncalvo/5-tools-i-use-every-day-as-a-software-developer-2k60 " className="read-more">Read More →</a>
            </div>
          </article>

          <article className="blog-card">
            <img src="https://tse2.mm.bing.net/th/id/OIP.PFZTURaEbKZLKGb3Wr_CqgHaEO?r=0&rs=1&pid=ImgDetMain&o=7&rm=3" alt="Blog 3" />
            <div className="blog-content">
              <h2>Beginner's Guide to JavaScript</h2>
              <p>A simple guide to understanding JavaScript fundamentals and building interactive websites.</p>
              <a href="https://geekvillage.com/beginners-guide-to-javascript/" className="read-more">Read More →</a>
            </div>
          </article>

        </div>
      </section>
    </>
  );
}

export default Blog;
