package repository

import (
	"sync"

	"ecommerce-api/internal/domain"
)

type OrderRepository interface {
	Save(o domain.Order)
	List() []domain.Order
}

type MemOrderRepo struct {
	mu     sync.RWMutex
	orders []domain.Order
}

func NewMemOrderRepo() *MemOrderRepo {
	return &MemOrderRepo{}
}

func (r *MemOrderRepo) Save(o domain.Order) {
	r.mu.Lock()
	defer r.mu.Unlock()

	r.orders = append(r.orders, o)
}

func (r *MemOrderRepo) List() []domain.Order {
	r.mu.RLock()
	defer r.mu.RUnlock()

	out := make([]domain.Order, len(r.orders))
	copy(out, r.orders)
	return out
}
