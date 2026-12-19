export default function Skeleton({ count = 6 }) {
  return (
    <ul className="grid" aria-busy="true" aria-label="Loading tasks">
      {Array.from({ length: count }).map((_, i) => (
        <li key={i} className="card skel">
          <div className="skel-line w60" />
          <div className="skel-line w90" />
          <div className="skel-line w40" />
        </li>
      ))}
    </ul>
  );
}
