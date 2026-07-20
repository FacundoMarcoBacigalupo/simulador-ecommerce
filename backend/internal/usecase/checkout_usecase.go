package usecase

import (
	"errors"
	"fmt"
	"time"

	"ecommerce-api/internal/domain"
	"ecommerce-api/internal/repository"
)

var ErrEmptyCart = errors.New("carrito vacio")

type CheckoutUseCase struct {
	products repository.ProductRepository
	cart     repository.CartRepository
	orders   repository.OrderRepository
}

func NewCheckoutUseCase(products repository.ProductRepository, cart repository.CartRepository, orders repository.OrderRepository) *CheckoutUseCase {
	return &CheckoutUseCase{products: products, cart: cart, orders: orders}
}

func (uc *CheckoutUseCase) Confirm() (domain.Order, error) {
	items := uc.cart.List()
	if len(items) == 0 {
		return domain.Order{}, ErrEmptyCart
	}

	var total float64
	for _, item := range items {
		p, err := uc.products.FindByID(item.ProductID)
		if err != nil {
			return domain.Order{}, err
		}
		total += p.Price * float64(item.Quantity)
	}

	order := domain.Order{
		ID:        fmt.Sprintf("ORD-%d", time.Now().UnixNano()),
		Items:     items,
		Total:     total,
		CreatedAt: time.Now(),
	}

	uc.orders.Save(order)
	uc.cart.Clear()

	return order, nil
}

func (uc *CheckoutUseCase) History() []domain.Order {
	return uc.orders.List()
}
