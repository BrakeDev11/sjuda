const WhatsAppFloat = () => {
  const phone = "51922341521";

  const message = encodeURIComponent(
    "Hola"+"\u{1F44B}"+"\nQuisiera más información respecto al servicio de transporte." +
    "\u{1F69B}\u{1F604}"
  );

  return (
    <a
      href={`https://wa.me/${phone}?text=${message}`}
      target="_blank"
      rel="noopener noreferrer"
      style={{
        position: "fixed",
        bottom: "20px",
        right: "20px",
        width: "60px",
        height: "60px",
        backgroundColor: "#25d366",
        borderRadius: "50%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        boxShadow: "0 4px 10px rgba(0,0,0,0.3)",
        zIndex: 1000,
        textDecoration: "none",
        animation: "pulse 1.5s infinite"

      }}
    >
      <img
        src="https://upload.wikimedia.org/wikipedia/commons/6/6b/WhatsApp.svg"
        alt="WhatsApp"
        width="35"
        height="35"
      />
    </a>
  );
};

export default WhatsAppFloat;
