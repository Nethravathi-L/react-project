
export default function Testimonials() {
  return (
    <section className="testimonials">

      <div className="testimonial-wrapper">

        {/* CARD 1 */}
        <div className="testimonial-card">
          <div className="quote-box">
            <p>“Leveraging technology for sustainable development”</p>
            <span className="play-btn">▶</span>
          </div>

          <img src="image/Gemini_Generated_Image_p9wo7qp9wo7qp9wo.png" alt="person1" />
        </div>

        {/* CARD 2 */}
        <div className="testimonial-card">
          <div className="quote-box">
            <p>“Digitising civic services for better life”</p>
            <span className="play-btn">▶</span>
          </div>

          <img src="image/Gemini_Generated_Image_95gh0195gh0195gh.png" alt="person2" />
        </div>

      </div>

      {/* BUTTON */}
      <div className="about-btn">
        <button>About Us</button>
      </div>

    </section>
  );
}