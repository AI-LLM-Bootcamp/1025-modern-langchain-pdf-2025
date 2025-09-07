import Image from 'next/image';
import styles from '../styles/pdf.module.css';

export default function PDFComponent(props) {
  const { pdf, onChange, onDelete, onChat } = props;
  return (
    <div className={styles.pdfRow}>
      <input
        className={styles.pdfCheckbox}
        name="selected"
        type="checkbox"
        checked={pdf.selected}
        onChange={(e) => onChange(e, pdf.id)}
      />
      <input
        className={styles.pdfInput}
        autoComplete="off"
        name="name"
        type="text"
        value={pdf.name}
        onChange={(e) => onChange(e, pdf.id)}
      />
      <a
        href={pdf.file}
        target="_blank"
        rel="noopener noreferrer"
        className={styles.viewPdfLink}
        title="View PDF"
      >
        <Image src="/document-view.svg" width="22" height="22" alt="View PDF" />
      </a>
      <button
        className={styles.chatBtn}
        onClick={() => onChat(pdf)}
        title="Chat with PDF"
      >
        <Image src="/chat-icon.svg" width="20" height="20" alt="Chat with PDF" />
      </button>
      <button
        className={styles.deleteBtn}
        onClick={() => onDelete(pdf.id)}
        title="Delete PDF"
      >
        <Image src="/delete-outline.svg" width="24" height="24" alt="Delete PDF" />
      </button>
    </div>
  );
}
