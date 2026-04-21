export default function Nosotros() {
  return (
    <div className="container">
      <div style={{display:"flex",justifyContent:"center", alignItems:"center",flexDirection: "column",textAlign:"justify",marginBottom:"40px" }}>
        <h1 className="rajdhani-bold">Acerca de Nosotros</h1>
        <p style={{ width:"100%",marginTop: "10px", lineHeight: "2" }}>
        Somos una empresa jurídica que brinda servicio de transporte de carga por carretera y logística, contamos con profesionales altamente capacitados, además nuestra empresa se caracteriza por ser eficiente, eficaz y responsable.
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Harum illum vero quod ex quaerat maiores minus cupiditate rem accusamus magni nulla eos, delectus labore itaque a, illo fuga natus! Non deleniti nemo consequuntur nam? Ab aliquam architecto voluptatibus sint, sunt assumenda accusamus ut in ad cum rerum ullam fugiat modi nostrum natus quis ipsa iure aperiam culpa nulla fuga temporibus, consequatur mollitia facere? Facere officia nesciunt nemo quisquasm voluptates explicabo, laborum, temporibus dolores qui natus dolorum tempore!
        </p>
      </div>

      <div className="caja">
        <div style={{display:"flex",justifyContent:"center", alignItems:"center", gap:"3s0px"}}>
          <div style={{flexDirection: "column"}}>
            <h1 className="rajdhani-bold">Misión</h1>
            <p style={{marginTop: "40px", lineHeight: "1.5" }}>
            Lorem ipsum, dolor sit amet consectetur adipisicing elit. Quasi voluptatibus eius laborum optio qui. Tempora amet ducimus perspiciatis esse veritatis magni consequuntur? Dolor, quibusdam error a laboriosam sunt odio? Eius, illum, quos dignissimos nisi quisquam modi quis ea, officiis harum dolore minima.
            </p> 
          </div>
          <img style={{width:"20%"}} src="bene1.png" alt="mision" />
        </div>
        <div style={{display:"flex",justifyContent:"center", alignItems:"center", gap:"30px",marginTop:"70px"}}>
          <div style={{flexDirection: "column"}}>
            <h1 className="rajdhani-bold">Vision</h1>
            <p style={{marginTop: "40px", lineHeight: "1.5" }}>
            Lorem ipsum, dolor sit amet consectetur adipisicing elit. Perspiciatis perferendis ratione, aut beatae sunt, veniam provident eius ab distinctio sequi quod similique laudantium obcaecati ipsum consequuntur culpa corporis, blanditiis porro! Aliquid, temporibus sapiente officiis perspiciatis dignissimos accusamus nostrum quod illo ab, asperiores qui.
            </p>
          </div>
          <img style={{width:"20%"}} src="bene1.png" alt="mision" />
        </div>
      </div>
    </div>
  );
}
