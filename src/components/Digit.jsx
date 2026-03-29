
export default function Digit() {
  return (
    <section className="digit">

      <div className="digit-container">

        {/* LEFT TEXT */}
        <div className="digit-left">
          <h4>DIGIT</h4>
          <p className="sub">by eGov Foundation</p>

          <h2>
            Our open source <br />
            <span>technology-for-good platform</span>
          </h2>

          <p className="desc">
            DIGIT, short for Digital Infrastructure for Governance, Inclusion
            and Transformation is eGov’s open-source platform with reusable
            building blocks and shared data registries that can be used to
            build solutions in multiple sectors.
          </p>

          <button>Explore the platform</button>
        </div>

        {/* RIGHT IMAGE */}
        <div className="digit-right">
          <img src="image/Gemini_Generated_Image_4w3x1s4w3x1s4w3x.png" alt="girl" />
        </div>

      </div>

    </section>
  );
}