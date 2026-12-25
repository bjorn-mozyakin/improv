import './ContentCard.scss'

function ContentCard({ children, textVariant = 'default' }) {
  return (
    <div className="content-card">
      <p className={`content-card__text content-card__text--${textVariant}`}>{children}</p>
    </div>
  )
}

export default ContentCard
