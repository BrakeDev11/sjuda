import { useEffect, useState } from "react";

export default function Home() {
  const images = ["/img1.jpeg", "/img2.png", "/img3.jpg"];
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % images.length);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <>
      {/* HERO */}
      <section className="hero">
        <img
          src={images[current]}
          alt="slide"
          className="hero-slide"
        />

        <div className="hero-overlay" />

        <div className="hero-content">
          <div className="hero-text">
            

            <h4 className="hero-subtitle">
              Apoyo logistico
            </h4>
            <h1 className="hero-title">
              TRANSPORTE DE CARGA TERRESTRE
            </h1>

            <p className="hero-sub">
              Somos un Operador Logístico dedicado al rubro de transporte de
              carga pesada, distribución, almacenaje, embalaje industrial y
              Courier, con cobertura a nivel nacional.
            </p>

            <figure className="hero-logo">
              <img src="/logoSJuda.png" alt="logo" />
            </figure>
          </div>
        </div>
      </section>

      {/* BENEFICIOS */}
      <section className="container">
        <h1 className="rajdhani-regular beneficios-title">
          Beneficios
        </h1>

        <p className="great-vibes-regular beneficios-sub">
          ¿Por qué trabajar con nosotros?
        </p>

        <div className="beneficios-grid">
          <div className="cardZoom">
            <h2 className="rajdhani-bold">ENVÍOS A TODO EL PERÚ</h2>
            <p>
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Nesciunt vel laudantium, doloribus illum quae ratione, qui soluta animi veniam ullam saepe, voluptas est. Eveniet ex dolorum, veniam neque nostrum esse! Alias architecto quod ducimus at qui, obcaecati dolorem provident quibusdam quia deserunt natus? Inventore quas ab repellat harum. Quidem repellendus ratione sit minima, cumque totam quas possimus accusamus distinctio repudiandae. Inventore, minima?
            </p>
            <img src="/bene1.png" alt="envios" className="zoomImg" />
          </div>

          <div className="cardZoom">
            <h2 className="rajdhani-bold">EFECTIVIDAD</h2>
            <p> 
              Lorem ipsum dolor sit amet, consectetur adipisicing elit. Placeat corporis provident sint voluptatem nostrum nisi rem, facilis adipisci quo? Eos fugit, voluptatem obcaecati quas nobis quos debitis eligendi modi enim aspernatur odio perspiciatis mollitia ab numquam, consequuntur voluptas sed quaerat, fugiat sint. Dolorum aspernatur nam asperiores minus iste. Odio quia perferendis commodi consequuntur. Tempore.
            </p>
            <img src="/bene2.png" alt="efectividad" className="zoomImg" />
          </div>

          <div className="cardZoom">
            <h2 className="rajdhani-bold">SEGURIDAD</h2>
            <p>
              Lorem ipsum dolor sit amet, consectetur adipisicing elit. Ratione voluptatum debitis rerum aliquid, harum dicta iure totam est quidem corporis saepe reiciendis repellat deleniti magni at qui assumenda voluptatibus repellendus sit eos esse accusamus beatae illo officiis. Quos iusto sapiente repudiandae, unde consectetur autem doloribus nulla enim nisi et voluptate minus, ad voluptates tempora libero optio mollitia architecto fuga dolorum recusandae aliquam omnis eius blanditiis beatae. Fugiat veritatis ratione sit ab!
            </p>
            <img src="/bene3.png" alt="seguridad" className="zoomImg" />
          </div>
        </div>
      </section>
    </>
  );
}


const cardStyle = {
  background: "#fff",
  padding: "25px",
  borderRadius: "10px",
  boxShadow: "0 2px 5px rgba(0,0,0,0.1)",
  textAlign: "center"
};
