export default function Footer() {
  return (
    <>
      {/* SUPPORTERS */}
      <section className="supporters">
        <h2>
          Our <span>Supporters</span>
        </h2>

        <div className="logos">
          <div>CO</div>
          <div>Bill & Melinda Gates Foundation</div>
          <div>TATA TRUSTS</div>
          <div>The Global Fund</div>
          <div>Nandan Nilekani</div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="footer">

        <div className="footer-container">

          {/* LEFT */}
          <div className="footer-left">
            <h2 className="logo">
              <span className="orange">e</span>Gov
            </h2>

            <p>
              Catalysing digital transformation in public service delivery
              at speed & scale.
            </p>

            <div className="social">
              <span>f</span>
              <span>x</span>
              <span>in</span>
              <span>▶</span>
            </div>
          </div>

          {/* CENTER */}
          <div className="footer-links">
            <h3>Useful Links</h3>
            <ul>
              <li>Home</li>
              <li>Our Impact</li>
              <li>DIGIT Sandbox</li>
            </ul>
          </div>

          <div className="footer-links">
            <h3>&nbsp;</h3>
            <ul>
              <li>Our People</li>
              <li>Financials</li>
              <li>Contact Us</li>
            </ul>
          </div>

          {/* RIGHT */}
          <div className="footer-subscribe">
            <h3>Subscribe Now</h3>
            <p>
              Receive regular updates of our monthly newsletter
              DOT – in your inbox.
            </p>

            <div className="subscribe-box">
              <input type="text" placeholder="Enter Your Email" />
              <button>📩</button>
            </div>
          </div>

        </div>

        {/* BOTTOM */}
        <div className="footer-bottom">
          <p>©2024. eGov. All Rights Reserved.</p>
          <div>
            <span>Privacy Policy</span>
            <span>Terms and Conditions</span>
          </div>
        </div>

      </footer>
    </>
  );
}