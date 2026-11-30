export default function Badge({ children, estado }) {
  return (
    <span className={`badge badge--${estado}`}>
      {children}
    </span>
  )
}
