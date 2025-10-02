import { useState, useEffect } from "react";
import type { PicsumType } from "./types/PicsumType";

export default function App() {
  const [contador, setContador] = useState<number>(0);
  const [datos, setDatos] = useState<Array<PicsumType>>([]);

  const obtenerDatos = async () => {
    try {
      const resultado: PicsumType[] = await fetch(
        "https://picsum.photos/v2/list?page=2&limit=25"
      ).then((res) => res.json());

      setDatos(resultado);
    } catch (error) {
      console.log("Existe un error al obtener datos", error);
    }
  };

  useEffect(() => {
    obtenerDatos();
  }, []);

  return (
    <div
      style={{
        padding: 24,
        border: "4px solid red",
        background: "#fffbe6",
        color: "#111",
        fontFamily: "system-ui, -apple-system, Segoe UI, Roboto, Arial",
      }}
    >
      <h1 className="display-5"> Laboratorio N° 4 -{contador}</h1>
      <p>Si ves este bloque con borde rojo, la app está montando bien.</p>

      <button
        className="btn btn-primary"
        onClick={() => setContador(contador + 1)}
      >
        Contador (+)
      </button>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))",
          gap: "12px",
          marginTop: "20px",
        }}
      >
        {datos.map((dato) => (
          <div
            key={dato.id}
            style={{
              border: "1px solid #ccc",
              borderRadius: "8px",
              background: "#fff",
              textAlign: "center",
              padding: "8px",
            }}
          >
            <img
              src={dato.download_url}
              alt={dato.author}
              style={{
                width: "100%",
                height: "150px",
                objectFit: "cover",
                borderRadius: "6px",
              }}
            />
            <h5>{dato.author}</h5>
          </div>
        ))}
      </div>
    </div>
  );
}
