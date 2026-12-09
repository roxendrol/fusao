import { memo, useEffect } from "react";
import hero from "../assets/img/hero.jpg";
import closet from "../assets/img/closet.jpg";
import banheiro from "../assets/img/banheiro.jpg";
import quarto from "../assets/img/quarto.jpg";
import living from "../assets/img/living.jpg";
import { Arrow, ArrowRightSmall, ArrowUpRight, InstagramIcon, Laurel, Plus, SawMark, WhatsAppIcon } from "./icons";
import { INSTAGRAM_URL, WA_DEFAULT } from "../config";
import { initStage } from "../stage";

const COPY =
  "Pequenos detalhes, grandes ambientes. A Fusão transforma espaços em experiências únicas, com móveis feitos sob medida para você.";

function DiscoverInner() {
  return (
    <>
      <span>VER PROJETOS</span>
      <Arrow />
    </>
  );
}

function Stage() {
  useEffect(() => {
    const dispose = initStage(hero);
    return dispose;
  }, []);

  return (
    <>
      <div id="stage" className="pre">
        <div className="glow" />
        <div className="caption">Onde o design encontra o conforto.</div>

        <div className="vid">
          <div className="poster" style={{ backgroundImage: `url(${hero})` }} />
        </div>

        <nav className="nav">
          <a className="logo" href="#top" data-go="top">
            <SawMark />
            <span>FUSÃO</span>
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
            <span>Conheça o mundo da Fusão Móveis</span>
            <span className="pill">SOB MEDIDA</span>
          </div>
          <p>
            Móveis planejados para o dia a dia,
            <br />
            com mais elegância e funcionalidade.
          </p>
        </div>

        <div className="fg award">
          <div className="row">
            <Laurel className="laurel" />
            <div>
              <div className="since">PROJETOS</div>
              <div className="year">100%</div>
            </div>
            <Laurel className="laurel r" />
          </div>
          <h3>Organizar com elegância</h3>
          <p>
            Marcenaria sob medida e
            <br />
            acabamento premium.
          </p>
          <Arrow className="arrow" />
        </div>

        <div className="fg photo">
          <div className="shot">
            <img src={living} alt="Living moderno com painel ripado e iluminação vertical" />
            <span>LIVING</span>
          </div>
          <div className="shot">
            <img src={closet} alt="Closet planejado em madeira clara" />
            <span>CLOSET</span>
          </div>
          <div className="shot">
            <img src={banheiro} alt="Banheiro com marcenaria sob medida" />
            <span>BANHEIRO</span>
          </div>
        </div>

        <div className="tb-slot hero" />
        <div className="tb-slot load" />
        <div className="fg tb">
          <h1>FUSÃO</h1>
          <div className="pwrap">
            <p className="pc">
              Mais que móveis planejados. A Fusão cria ambientes únicos, com marcenaria sob medida, acabamento premium e
              design para o seu dia a dia.
            </p>
            <p className="pl">
              Mais que móveis planejados. A Fusão cria ambientes únicos, com marcenaria sob medida, acabamento premium e
              design para o seu dia a dia.
            </p>
          </div>
        </div>

        <div className="fg cta">
          <a className="disc" href="#projetos" data-go="projetos">
            <DiscoverInner />
          </a>
          <div className="btns">
            <a className="btn wa-btn" href={WA_DEFAULT} target="_blank" rel="noopener noreferrer">
              <WhatsAppIcon />
              Orçar no WhatsApp
            </a>
            <a className="btn ig-btn" href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer">
              <InstagramIcon />
              Seguir no Instagram
            </a>
          </div>
        </div>

        <div className="fg explore" data-go="grid">
          <span>EXPLORE MAIS</span>
        </div>

        <section className="panel">
          {/* slots */}
          <div className="slot s-title1"><span className="t">NOSSA <b>ARTE</b></span></div>
          <div className="slot s-title2"><span className="t">NOSSA <b>ARTE</b></span></div>
          <div className="slot s-copy1" />
          <div className="slot s-copy2" />
          <div className="slot s-disc1"><div className="d"><DiscoverInner /></div></div>
          <div className="slot s-disc2"><div className="d"><DiscoverInner /></div></div>
          <div className="slot s-tl1" />
          <div className="slot s-tl2" />
          <div className="slot s-tr1" />
          <div className="slot s-tr2" />
          <div className="slot s-k2" />

          <div className="p-title">
            NOSSA <b>ARTE</b>
          </div>
          <p className="copy c">{COPY}</p>
          <p className="copy l">{COPY}</p>
          <a className="p-disc" href="#projetos" data-go="projetos">
            <DiscoverInner />
          </a>

          <div className="tile tl">
            <img src={quarto} alt="Quarto com marcenaria sob medida e painel amadeirado iluminado" />
            <div className="ic"><ArrowUpRight /></div>
          </div>
          <div className="tile tr">
            <img src={banheiro} alt="Banheiro com gabinete em madeira e nicho iluminado" />
            <div className="ic"><ArrowRightSmall /></div>
          </div>

          <div className="tcard">
            <div className="plus"><Plus /></div>
            <h3>
              O que é a arte de
              <br />
              organizar com elegância?
            </h3>
            <p>É unir funcionalidade e estética: prateleiras amplas, gavetas espaçosas e cada centímetro pensado para você.</p>
            <a className="more" href={WA_DEFAULT} target="_blank" rel="noopener noreferrer">
              Pedir orçamento →
            </a>
          </div>
        </section>
      </div>
      <div id="spacer" style={{ height: "191vh" }} />
    </>
  );
}

export default memo(Stage);
