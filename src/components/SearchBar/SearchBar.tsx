import toast from "react-hot-toast";
import styles from "./SearchBar.module.css";

interface SearchBarProps {
  onSubmit: (query: string) => void;
}

export default function SearchBar({ onSubmit }: SearchBarProps) {
  const handleSubmit = (formData: FormData) => {
    const rawQuery = formData.get("query");
    const trimmed = typeof rawQuery === "string" ? rawQuery.trim() : "";

    if (!trimmed) {
      toast.error("Введи назву фільму для пошуку");
      return;
    }

    onSubmit(trimmed);
  };

  return (
    <header className={styles.header}>
      <form className={styles.form} action={handleSubmit}>
        <input
          className={styles.input}
          type="text"
          name="query"
          placeholder="Пошук фільмів..."
          autoComplete="off"
          autoFocus
        />
        <button className={styles.button} type="submit">
          Пошук
        </button>
      </form>
    </header>
  );
}
