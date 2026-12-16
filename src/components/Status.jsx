export default function Status({ error }) {
  if (!error) return null;
  return (
    <p className="status error" role="alert">
      {error}
    </p>
  );
}