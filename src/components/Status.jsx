export default function Status({ loading, error }) {
  if (loading) return <p className="status">Loading...</p>;
  if (error) return <p className="status error">{error}</p>;
  return null;
}