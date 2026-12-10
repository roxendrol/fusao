import { memo, useEffect } from "react";
import { Arrow, ArrowRightSmall, ArrowUpRight, InstagramIcon, Laurel, Plus, SawMark, WhatsAppIcon } from "./icons";
import { Lines, useSite } from "../content";
import { initStage } from "../stage";

function DiscoverInner({ label }: { label: string }) {
  return (
    <>
      <span>{label}</span>
      <Arrow />
    </>
  );
}

function Stage() {
  const { c, WA_DEFAULT, INSTAGRAM_URL } = useSite();
  const { hero, panel } = c;

  useEffect(() => {
    const dispose = initStage(hero.image);
    return dispose;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <>
      <div id="stage" className="pre">
        <div className="glow" />
        <div className="caption">{hero.caption}</div>

        <div className="vid">
          <div className="poster" style={{ backgroundImage: `url(${hero.image})` }} />
        </div>

        <nav className="nav">
          <a className="logo" href="#top" data-go="top">
            <SawMark />
            <span>{c.brand.logo}</span>
          </a>
          <div className="links">
            <a href="#sobre" data-go="sobre">NOSSA HISTÓRIA</a>
            <a href="#projetos" data-go="projetos">PROJETOS</a>
            <a href="#contato" data-go="contato">CONTATO</a>
          </div>
          <a className="wa" href={WA_DEFAULT} target="_blank" rel="noopener noreferrer">
            <WhatsAppIcon />
            <span>WHATSAPP</span>
          </a>
          <button
            className="menu"
            aria-label="Abrir menu"
            onClick={() => window.dispatchEvent(new Event("open-menu"))}
          />
          <div className="hair" />
        </nav>

        <div className="fg note">
          <div className="l1">
            <span>{hero.noteTitle}</span>
            <span className="pill">{hero.notePill}</span>
          </div>
          <p>
            <Lines text={hero.noteText} />
          </p>
        </div>

        <div className="fg award">
          <div className="row">
            <Laurel className="laurel" />
            <div>
              <div className="since">{hero.awardLabel}</div>
              <div className="year">{hero.awardValue}</div>
            </div>
            <Laurel className="laurel r" />
          </div>
          <h3>{hero.awardTitle}</h3>
          <p>
            <Lines text={hero.awardText} />
          </p>
          <Arrow className="arrow" />
        </div>

        <div className="fg photo">
          {c.shots.map((s, i) => (
            <div className="shot" key={i}>
              <img src={s.img} alt={s.alt} />
              <span>{s.label}</span>
            </div>
          ))}
        </div>

        <div className="tb-slot hero" />
        <div className="tb-slot load" />
        <div className="fg tb">
          <h1>{hero.title}</h1>
          <div className="pwrap">
            <p className="pc">{hero.paragraph}</p>
            <p className="pl">{hero.paragraph}</p>
          </div>
        </div>

        <div className="fg cta">
          <a className="disc" href="#projetos" data-go="projetos">
            <DiscoverInner label={hero.discover} />
          </a>
          <div className="btns">
            <a className="btn wa-btn" href={WA_DEFAULT} target="_blank" rel="noopener noreferrer">
              <WhatsAppIcon />
              {hero.waButton}
            </a>
            <a className="btn ig-btn" href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer">
              <InstagramIcon />
              {hero.igButton}
            </a>
          </div>
        </div>

        <div className="fg explore" data-go="grid">
          <span>{hero.explore}</span>
        </div>

        <section className="panel">
          {/* slots */}
          <div className="slot s-title1"><span className="t">{panel.titleA} <b>{panel.titleB}</b></span></div>
          <div className="slot s-title2"><span className="t">{panel.titleA} <b>{panel.titleB}</b></span></div>
          <div className="slot s-copy1" />
          <div className="slot s-copy2" />
          <div className="slot s-disc1"><div className="d"><DiscoverInner label={panel.discover} /></div></div>
          <div className="slot s-disc2"><div className="d"><DiscoverInner label={panel.discover} /></div></div>
          <div className="slot s-tl1" />
          <div className="slot s-tl2" />
          <div className="slot s-tr1" />
          <div className="slot s-tr2" />
          <div className="slot s-k2" />

          <div className="p-title">
            {panel.titleA} <b>{panel.titleB}</b>
          </div>
          <p className="copy c">{panel.copy}</p>
          <p className="copy l">{panel.copy}</p>
          <a className="p-disc" href="#projetos" data-go="projetos">
            <DiscoverInner label={panel.discover} />
          </a>

          <div className="tile tl">
            <img src={panel.tileLeftImg} alt={panel.tileLeftAlt} />
            <div className="ic"><ArrowUpRight /></div>
          </div>
          <div className="tile tr">
            <img src={panel.tileRightImg} alt={panel.tileRightAlt} />
            <div className="ic"><ArrowRightSmall /></div>
          </div>

          <div className="tcard">
            <div className="plus"><Plus /></div>
            <h3>
              <Lines text={panel.cardTitle} />
            </h3>
            <p>{panel.cardText}</p>
            <a className="more" href={WA_DEFAULT} target="_blank" rel="noopener noreferrer">
              {panel.cardLink}
            </a>
          </div>
        </section>
      </div>
      <div id="spacer" style={{ height: "191vh" }} />
    </>
  );
}

export default memo(Stage);
