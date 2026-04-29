import "./TopCards.scss";

const TopCards = ({cards}) => {

  return (
    <div className="dashboard__cards">
      {cards.map((card, index) => (
        <div className="card" key={index}>

          <div className={`card__icon ${card.color}`}>
            {card.icon}
          </div>

          <h4>{card.title}</h4>

          <h2>{card.value}</h2>

          <p>{card.change}</p>

          <div className="card__shape"></div>
        </div>
      ))}
    </div>
  );
};

export default TopCards;