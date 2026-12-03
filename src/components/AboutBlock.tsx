import Photo from "./Photo";
import Reveal from "./Reveal";

export default function AboutBlock() {
  return (
    <>
      <section className="about" id="about">
        <Reveal className="about-label">
          <small>(ABOUT) — CONCEPT NOTE 01</small>
        </Reveal>
        <div className="about-grid">
          <Reveal className="about-text" kind="wipe">
            <h2>
              <span>NOT MADE</span>
              <span>FOR</span>
              <span className="blk">EVERYBODY.</span>
            </h2>
            <ul className="about-list">
              {["MUSIC.", "CULTURE.", "STREET.", "INTERNET."].map((w, i) => (
                <li key={w} style={{ ["--k" as string]: i }}>
                  <small>0{i + 1}</small>
                  {w}
                </li>
              ))}
            </ul>
          </Reveal>
          <div className="about-photos">
            <Reveal kind="right" className="ap ap1">
              <Photo src="/img/arch/19225024.jpg" t="bw" w={900} h={1350} alt="Portrait behind metal bars" />
              <span className="ap-cap">behind the bars, 2012</span>
            </Reveal>
            <Reveal kind="left" className="ap ap2" delay={120}>
              <Photo src="/img/arch/12363275.jpg" t="warm" w={900} h={1350} alt="Street portrait in camo" />
              <span className="tape" />
            </Reveal>
            <span className="sticker tag-label ap-st">CHICAGO, IL.</span>
            <span className="spin-slow big-star ap-star">★</span>
          </div>
        </div>
      </section>

      <section className="tribute">
        <Photo src="/img/p/drop.jpg" t="dark" w={1100} h={619} className="tribute-bg" alt="" />
        <Reveal className="tribute-in">
          <small>A VISUAL TRIBUTE —</small>
          <h2>
            A VISUAL TRIBUTE <br />
            TO THE <em>GLO</em> ERA.
          </h2>
          <p>
            GLO WORLD is an unofficial fan concept: a store from an alternate universe built on old Tumblr pages,
            flash photos from cheap digital cameras and Chicago drill. It is a portfolio project — nothing here is for
            sale and nothing is affiliated with Chief Keef or Glo Gang.
          </p>
        </Reveal>
      </section>
    </>
  );
}
