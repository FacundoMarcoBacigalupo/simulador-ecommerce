package repository

import (
	"errors"
	"sync"

	"ecommerce-api/internal/domain"
)

var ErrCartItemNotFound = errors.New("item no esta en el carrito")

type CartRepository interface {
	List() []domain.CartItem
	Add(productID, qty int)
	Remove(productID int) (int, error)
	Clear()
}

type MemCartRepo struct {
	mu    sync.Mutex
	items map[int]int
}

func NewMemCartRepo() *MemCartRepo {
	return &MemCartRepo{items: make(map[int]int)}
}

func (r *MemCartRepo) List() []domain.CartItem {
	r.mu.Lock()
	defer r.mu.Unlock()

	out := make([]domain.CartItem, 0, len(r.items))
	for id, qty := range r.items {
		out = append(out, domain.CartItem{ProductID: id, Quantity: qty})
	}
	return out
}

func (r *MemCartRepo) Add(productID, qty int) {
	r.mu.Lock()
	defer r.mu.Unlock()

	r.items[productID] += qty
}

func (r *MemCartRepo) Remove(productID int) (int, error) {
	r.mu.Lock()
	defer r.mu.Unlock()

	qty, ok := r.items[productID]
	if !ok {
		return 0, ErrCartItemNotFound
	}

	delete(r.items, productID)
	return qty, nil
}

func (r *MemCartRepo) Clear() {
	r.mu.Lock()
	defer r.mu.Unlock()

	r.items = make(map[int]int)
}
