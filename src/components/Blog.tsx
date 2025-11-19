import React from 'react';

const Blog: React.FC = () => {
  const posts = [
    { image: '/images/post-image1.jpg', category: 'Fashion', date: 'jul 11, 2022', title: 'How to look outstanding in pastel', excerpt: 'Dignissim lacus,turpis ut suspendisse vel tellus.Turpis purus,gravida orci,fringilla...' },
    { image: '/images/post-image2.jpg', category: 'Fashion', date: 'jul 11, 2022', title: 'Top 10 fashion trend for summer', excerpt: 'Turpis purus, gravida orci, fringilla dignissim lacus, turpis ut suspendisse vel tellus...' },
    { image: '/images/post-image3.jpg', category: 'Fashion', date: 'jul 11, 2022', title: 'Crazy fashion with unique moment', excerpt: 'Turpis purus, gravida orci, fringilla dignissim lacus, turpis ut suspendisse vel tellus...' },
  ];

  return (
    <section className="blog py-5">
      <div className="container">
        <div className="d-flex flex-wrap justify-between items-center mt-5 mb-3">
          <h4 className="uppercase">Read Blog Posts</h4>
          <a href="/" className="btn-link">View All</a>
        </div>
        <div className="row">
          {posts.map((post, index) => (
            <div key={index} className="col-md-4">
              <article className="post-item">
                <div className="post-image">
                  <a href="/">
                    <img src={post.image} alt="image" className="post-grid-image img-fluid w-full" />
                  </a>
                </div>
                <div className="post-content d-flex flex-wrap gap-2 my-3">
                  <div className="post-meta uppercase text-sm text-secondary">
                    <span className="post-category">{post.category} /</span>
                    <span className="meta-day"> {post.date}</span>
                  </div>
                  <h5 className="post-title uppercase">
                    <a href="/">{post.title}</a>
                  </h5>
                  <p>{post.excerpt}</p>
                </div>
              </article>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Blog;

