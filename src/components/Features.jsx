export default function Features() {
  return (
    <section className="features-wrapper">

      <div className="features-card">

        {/* LEFT SIDE */}
        <div className="features-left">
          <h2>
            Big problems need <br />
            <span>bold approaches</span>
          </h2>

          <button className="pill active">Public Health</button>
          <button className="pill">Public Finance</button>
          <button className="pill">Local Governance</button>
          <button className="pill">Water & Sanitation</button>
        </div>

        {/* RIGHT SIDE */}
        <div className="features-right">

          {/* CARD 1 */}
          <div className="info-card aqua">
            <h3>210+</h3>
            <p>cities LIVE with 10BedICU across India</p>
            <button>Read More</button>
            <img src="image/Gemini_Generated_Image_nqmw12nqmw12nqmw.png" alt="" />
          </div>

          {/* CARD 2 */}
          <div className="info-card blue">
            <h3>2 Bn</h3>
            <p>COVID-19 vaccination certificates issued</p>
            <button>Read More</button>
            <img src="image/Gemini_Generated_Image_1kwcmj1kwcmj1kwc.png" alt="" />
          </div>

        </div>

      </div>

    </section>
  );
}