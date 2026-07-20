package domain

type Product struct {
	ID          int     `json:"id"          firestore:"id"`
	Name        string  `json:"name"        firestore:"name"`
	Description string  `json:"description" firestore:"description"`
	Price       float64 `json:"price"       firestore:"price"`
	Stock       int     `json:"stock"       firestore:"stock"`
	Category    string  `json:"category"    firestore:"category"`
	Image       string  `json:"image"       firestore:"image"`
}
