export default function Button({ href, children, variant = 'primary', onClick }) {
  return (
    <a className={`button ${variant}`} href={href} onClick={onClick}>
      {children}
    </a>
  )
}
