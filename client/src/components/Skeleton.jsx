export function TableSkeleton({ rows = 4 }) {
  return (
    <div className="table-wrap">
      <table>
        <tbody>
          {Array.from({ length: rows }).map((_, i) => (
            <tr key={i}>
              {Array.from({ length: 7 }).map((_, j) => (
                <td key={j}><div className="skeleton-bar" /></td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function CardSkeleton({ count = 3 }) {
  return (
    <div className="grid">
      {Array.from({ length: count }).map((_, i) => (
        <div className="card" key={i}>
          <div className="skeleton-bar" style={{ width: "40%", height: "18px", marginBottom: "12px" }} />
          <div className="skeleton-bar" style={{ height: "14px", marginBottom: "8px" }} />
          <div className="skeleton-bar" style={{ width: "70%", height: "14px" }} />
        </div>
      ))}
    </div>
  );
}
