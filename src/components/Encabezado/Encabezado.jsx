import styles from './Encabezado.module.css';
export const Encabezado = ({ usuarioActivo }) => {
  return (
    <header className={styles.header}>
      <h1 className={styles.title}>Instituto Nacional Cornelio Azrnón Sierra-10073</h1>
 
      <p className={styles.userText}>Usuario activo: {usuarioActivo}</p>
    </header>
  );
};
