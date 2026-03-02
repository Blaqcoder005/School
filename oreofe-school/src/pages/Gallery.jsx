import React from "react";
import "../styles/global.css";

function Gallery() {
  // Sample gallery images
  const images = [
    "/images/gallery1.jpg",
    "/images/gallery2.jpg",
    "/images/gallery3.jpg",
    "/images/gallery4.jpg",
    "/images/gallery5.jpg",
    "/images/gallery6.jpg"
  ];

  return (
    <main className="gallery-page">
      <section className="gallery-header">
        <h2>Gallery</h2>
        <p>Explore our school activities, events, and celebrations.</p>
      </section>

      <section className="gallery-grid">
        {images.map((img, idx) => (
          <div key={idx} className="gallery-card">
            <img src={img} alt={`Gallery ${idx + 1}`} />
          </div>
        ))}
      </section>
    </main>
  );
}

export default Gallery;
