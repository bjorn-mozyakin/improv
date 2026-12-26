import './ContentCard.scss'

function ContentCard({ children, textVariant = 'default' }) {
  return (
    <div className="content-card">
      <div className={`content-card__text content-card__text--${textVariant}`}>{children}</div>
    </div>
  )
}

export default ContentCard
