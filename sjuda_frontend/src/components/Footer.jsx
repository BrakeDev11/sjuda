export default function Footer(){
    return (
        <footer className="footer" style={{
            background:"#384959",
            color:"#fff",
            padding:"10px",
            margin:"0",
            }}>
                <p>SJUDA IRL © {new Date().getFullYear()} - Todos los derechos reservados</p>
        </footer>
    )
}