import './ServiceCard.css'

export const ServiceCard = ({ title, text, img }) => {
  return (
    <div className="service-card">
      <img className="service-card--img" src={img} alt="delivery-truck" />
      <h5 className="service-card--title">{title}</h5>
      <span className="service-card--text">
        {text}
      </span>
    </div>
  )
}
