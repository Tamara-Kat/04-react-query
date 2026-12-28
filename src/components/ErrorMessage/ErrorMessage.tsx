interface ErrorMessageProps {
  message?: string;
}

export default function ErrorMessage({
  message = "Сталася помилка під час завантаження. Спробуй ще раз.",
}: ErrorMessageProps) {
  return (
    <p style={{ textAlign: "center", padding: "24px", color: "#dc2626" }}>
      {message}
    </p>
  );
}
