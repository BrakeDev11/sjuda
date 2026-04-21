const servicios = [
  {
    titulo: "Desarrollo Web Corporativo",
    detalle: "Creamos sitios profesionales para empresas y marcas."
  },
  {
    titulo: "Sistemas a la Medida",
    detalle: "Soluciones personalizadas según tus necesidades."
  },
  {
    titulo: "Automatización y Bases de Datos",
    detalle: "Optimización de procesos empresariales."
  }
];

export default function Servicios() {
  return (
    <>
      <h1>Servicios</h1>

      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
        gap: "20px",
        marginTop: "30px"
      }}>
        {servicios.map((s, index) => (
          <div key={index} style={cardStyle}>
            <h2>{s.titulo}</h2>
            <p>{s.detalle}</p>
          </div>
        ))}
      </div>
    </>
  );
}

const cardStyle = {
  background: "#fff",
  padding: "20px",
  borderRadius: "10px",
  boxShadow: "0 2px 5px rgba(0,0,0,0.1)"
};
