import { useState, useEffect } from 'react';
import { actualizarAlumno } from '../../services/alumnosService';
import { manejarError } from '../../utils/manejarError';
import { validarCampos } from '../../utils/validarCampos';
import styles from "./FormularioEditar.module.css";

const estadoInicial = {
  nombre: '',
  apellido: '',
  grado: '',
  seccion: '',
};
 
export const FormularioEditar = ({ alumnoEditar, onGuardado, onCancelar }) => {
  const [campos, setCampos] = useState(estadoInicial);
  const [errores, setErrores] = useState({});
 
  useEffect(() => {
    setCampos({
      nombre: alumnoEditar?.nombre || '',
      apellido: alumnoEditar?.apellido || '',
      grado: alumnoEditar?.grado || '',
      seccion: alumnoEditar?.seccion || '',
    });
  }, [alumnoEditar]);
 
  const handleChange = (e) => {
    const { name, value } = e.target;
 
    setCampos((anterior) => ({ ...anterior, [name]: value }));
 
    if (errores[name]) {
      setErrores((anterior) => ({ ...anterior, [name]: null }));
    }
  };
 
  const handleGuardar = async () => {
    const erroresEncontrado = validarCampos(campos);
 
    if (Object.keys(erroresEncontrado).length > 0) {
      setErrores(erroresEncontrado);
      return;
    }
 
    try {
      await actualizarAlumno(alumnoEditar.id, campos);
      onGuardado();
    } catch (error) {
      console.error('Error al momento de guardar un alumno');
      manejarError(error);
    }
  };
 
  return (
    <div className={styles.container}>
      <h2 className={styles.title}>Actualizar alumno</h2>
 
      <div className={styles.formGroup}>
        <label className={styles.label}>Nombre</label>
        <input
          className={styles.input}
          type='text'
          name='nombre'
          value={campos.nombre}
          onChange={handleChange}
          placeholder='Ej: Vidal'
        />
        {errores.nombre && <p className={styles.errorText}>{errores.nombre}</p>}
      </div>
 
      <div className={styles.formGroup}>
        <label className={styles.label}>Apellido</label>
        <input
          className={styles.input}
          type='text'
          name='apellido'
          value={campos.apellido}
          onChange={handleChange}
          placeholder='Ej: Amaya'
        />
        {errores.apellido && <p className={styles.errorText}>{errores.apellido}</p>}
      </div>
 
      <div className={styles.formGroup}>
        <label className={styles.label}>Grado</label>
        <select 
          className={styles.select} 
          name='grado' 
          value={campos.grado} 
          onChange={handleChange}
        >
          <option value=''>Selecciona un grado</option>
          <option value='7to'>7to</option>
          <option value='8to'>8to</option>
          <option value='9to'>9to</option>
          <option value='1º'>1Bto</option>
          <option value='2º'>2Bto</option>
          <option value='3º'>3Bto</option>
          
        </select>
        {errores.grado && <p className={styles.errorText}>{errores.grado}</p>}
      </div>
 
      <div className={styles.formGroup}>
        <label className={styles.label}>Sección</label>
        <select 
          className={styles.select} 
          name='seccion' 
          value={campos.seccion} 
          onChange={handleChange}
        >
          <option value=''>Selecciona una sección</option>
          <option value='A'>A</option>
          <option value='B'>B</option>
          <option value='D'>D</option>
          <option value='K'>K</option>
        </select>
        {errores.seccion && <p className={styles.errorText}>{errores.seccion}</p>}
      </div>
 
      <div className={styles.actions}>
        <button className={styles.submitButton} onClick={handleGuardar}>
          Actualizar alumno
        </button>
 
        <button className={styles.cancelButton} onClick={onCancelar}>
          Cancelar
        </button>
      </div>
    </div>
  );
};