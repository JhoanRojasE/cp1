import { Link } from "react-router-dom";

export default function Navbar({ brand }) {

    const isMobile = window.innerWidth <= 768;

    return (
        <nav style={{
            ...style.nav,
            flexDirection: isMobile ? "column" : "row",
            alignItems: isMobile ? "flex-start" : "center"
        }}>
            <h2 style={{ marginBottom: isMobile ? "1rem" : "0" }}>
                {brand}
            </h2>

            <ul style={{
                ...style.ul,
                flexDirection: isMobile ? "column" : "row",
                width: isMobile ? "100%" : "auto"
            }}>
                <li>
                    <Link style={style.link} to="/">Inicio</Link>
                </li>
                <li>
                    <Link style={style.link} to="/products">Productos</Link>
                </li>
                <li>
                    <Link style={style.link} to="/contact">Contacto</Link>
                </li>
            </ul>
        </nav>
    );
}

const style = {
    nav: {
        display: "flex",
        justifyContent: "space-between",
        padding: "1rem 2rem",
        backgroundColor: "#333",
        color: "#fff",
        flexWrap: "wrap"
    },
    ul: {
        listStyle: "none",
        display: "flex",
        gap: "1.5rem",
        padding: 0,
        margin: 0
    },
    link: {
        textDecoration: "none",
        color: "#fff",
        fontWeight: "500"
    }
};