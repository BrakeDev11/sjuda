export default function Contacto() {
  return (
  <div className="container">
    <div className="contact">
      <div style={{alignItems:"center"}} >
        <h1 style={{textAlign:"center"}}>Contacto</h1>
        <p style={{ marginTop: "10px" }}>
          Escríbenos y nos comunicaremos contigo pronto.
        </p>

        <form style={{
          display: "flex",
          flexDirection: "column",
          gap: "15px",
          marginTop: "20px",
          textAlign:"center"
        }}>
          <input type="text" placeholder="Tu nombre" style={input} />
          <input type="email" placeholder="Correo electrónico" style={input} />
          <textarea placeholder="Tu mensaje" rows="4" style={input}></textarea>

          <button style={{
            background: "#0077ff",
            color: "white",
            border: "none",
            padding: "12px",
            borderRadius: "5px",
            cursor: "pointer"
          }}>
            Enviar mensaje
          </button>
        </form>

        <h3 style={{ marginTop: "40px" }}>Información de contacto</h3>
        <p>Email: contacto@sjuda.com</p>
        <p>Teléfono: +51 999 999 999</p>
      </div>
      <div 
        style={{
          display:"flex",
          justifyContent:"center",
          textAlign:"center"
          }}>
          <img src="/logoSJuda.png" alt="imagen" />
      </div>
    </div>
  </div>
  );
}

const input = {
  padding: "12px",
  borderRadius: "5px",
  border: "1px solid #ccc"
};
