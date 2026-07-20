package usecase

import (
	"errors"

	"ecommerce-api/internal/domain"
	"ecommerce-api/internal/repository"
)

var ErrInvalidQuantity = errors.New("cantidad invalida")

type CartUseCase struct {
	products repository.ProductRepository
	cart     repository.CartRepository
}

func NewCartUseCase(products repository.ProductRepository, cart repository.CartRepository) *CartUseCase {
	return &CartUseCase{products: products, cart: cart}
}

func (uc *CartUseCase) List() []domain.CartItem {
	return uc.cart.List()
}

func (uc *CartUseCase) Add(productID, qty int) ([]domain.CartItem, error) {
	if qty <= 0 {
		return nil, ErrInvalidQuantity
	}

	if err := uc.products.DecreaseStock(productID, qty); err != nil {
		return nil, err
	}

	uc.cart.Add(productID, qty)
	return uc.cart.List(), nil
}

func (uc *CartUseCase) Remove(productID int) ([]domain.CartItem, error) {
	qty, err := uc.cart.Remove(productID)
	if err != nil {
		return nil, err
	}

	if err := uc.products.IncreaseStock(productID, qty); err != nil {
		return nil, err
	}

	return uc.cart.List(), nil
}
