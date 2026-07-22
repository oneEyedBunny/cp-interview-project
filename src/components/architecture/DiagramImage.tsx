import styles from "./DiagramImage.module.css";

interface DiagramImageProps {
  src: string;
  alt: string;
}

export function DiagramImage({ src, alt }: DiagramImageProps) {
  return (
    <div className={styles.diagram}>
      <img src={src} alt={alt} />
    </div>
  );
}
