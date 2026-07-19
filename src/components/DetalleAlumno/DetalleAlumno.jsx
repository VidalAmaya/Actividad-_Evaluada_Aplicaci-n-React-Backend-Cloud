import { useState, useEffect } from "react";
import { obtenerAlumnoPorId } from "../../services/alumnosService.js";
import styles from "./DetalleAlumno.module.css";

export const DetalleAlumno = ({ idAlumno, onCerrar }) => {
  const [alumno, setAlumno] = useState(null);

  useEffect(() => {
    const fetchAlumnoPorId = async () => {
      try {
        const res = await obtenerAlumnoPorId(idAlumno);

        setAlumno(res);
      } catch (error) {
        console.error("Error al obtener un alumno por su id: ", error);
      }
    };

    fetchAlumnoPorId();
  }, [idAlumno]);

  return (
    <div className={styles.container}>
      <h2 className={styles.title}>Detalle del alumno</h2>

      <p className={styles.infoText}>
        <strong>Nombre:</strong> {alumno?.nombre} {alumno?.apellido}
      </p>

      <p className={styles.infoText}>
        <strong>Grado:</strong> {alumno?.grado}
      </p>

      <p className={styles.infoText}>
        <strong>Sección:</strong> {alumno?.seccion}
      </p>

      <button className={styles.closeButton} onClick={onCerrar}>
        Cerrar detalle
      </button>
    </div>
  );
};
