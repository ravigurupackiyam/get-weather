export default function Skeleton() {
    return (
        <div className="card skeleton" aria-busy="true" aria-label="Loading weather">
            <div className="bar" style={{ width: "50%" }} />
            <div className="bar" style={{ width: "30%", height: 48 }} />
            <div className="bar" style={{ width: "40%" }} />
            <div className="bar" style={{ width: "80%" }} />
        </div>
    );
}