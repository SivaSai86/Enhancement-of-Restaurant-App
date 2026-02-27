import {useState, useContext} from 'react'
import CartContext from '../../context/CartContext'
import './index.css'

const DishItem = ({dishDetails}) => {
  const {
    dishName,
    dishType,
    dishPrice,
    dishCurrency,
    dishDescription,
    dishImage,
    dishCalories,
    addonCat,
    dishAvailability,
  } = dishDetails

  const [quantity, setQuantity] = useState(0)
  const {addCartItem} = useContext(CartContext)

  const onIncreaseQuantity = () => setQuantity(prevState => prevState + 1)
  const onDecreaseQuantity = () =>
    setQuantity(prevState => (prevState > 0 ? prevState - 1 : 0))

  const onAddItemToCart = () => {
    addCartItem({...dishDetails, quantity})
    setQuantity(0)
  }

  return (
    <li className="modern-dish-card">
      <div className="dish-info">
        {/* Veg/Non-Veg Badge */}
        <div className={`type-badge ${dishType === 1 ? 'non-veg' : 'veg'}`}>
          <div className="type-dot" />
        </div>

        <h1 className="modern-dish-name">{dishName}</h1>
        <p className="modern-dish-price">
          {dishCurrency} {dishPrice}
        </p>
        <p className="modern-dish-desc">{dishDescription}</p>

        {dishAvailability ? (
          <div className="action-area">
            <div className="modern-controller">
              <button type="button" onClick={onDecreaseQuantity}>
                -
              </button>
              <span>{quantity}</span>
              <button type="button" onClick={onIncreaseQuantity}>
                +
              </button>
            </div>
            {quantity > 0 && (
              <button
                type="button"
                className="modern-add-btn"
                onClick={onAddItemToCart}
              >
                Add to Cart
              </button>
            )}
          </div>
        ) : (
          <p className="out-of-stock">Out of Stock</p>
        )}

        {addonCat.length > 0 && (
          <p className="customizable">Customization available</p>
        )}
      </div>

      <div className="dish-visuals">
        <div className="image-wrapper">
          <img className="modern-dish-img" alt={dishName} src={dishImage} />
          <div className="calories-pill">{dishCalories} Cal</div>
        </div>
      </div>
    </li>
  )
}

export default DishItem
