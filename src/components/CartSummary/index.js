import CartContext from '../../context/CartContext'

import './index.css'

const CartSummary = () => (
  <CartContext.Consumer>
    {value => {
      const {cartList} = value
      const gettotalprice = () => {
        let total = 0
        cartList.forEach(item => {
          total += item.price * item.quantity
        })
        return total
      }
      return (
        <div className="card">
          <h1>Order Total: Rs {gettotalprice()}</h1>
          <p>{cartList.length} items in cart</p>
          <button className="remove">Checkout</button>
        </div>
      )
    }}
  </CartContext.Consumer>
)

export default CartSummary
