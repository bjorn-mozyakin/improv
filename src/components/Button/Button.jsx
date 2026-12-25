import './Button.scss'

function Button({ children, onClick, variant = 'secondary', type = 'button' }) {
  return (
    <button type={type} className={`button button--${variant}`} onClick={onClick}>
      {children}
    </button>
  )
}

export default Button
