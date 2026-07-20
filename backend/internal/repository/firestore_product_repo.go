package repository

import (
	"context"
	"errors"
	"fmt"
	"strconv"

	"cloud.google.com/go/firestore"
	"google.golang.org/api/iterator"
	"google.golang.org/grpc/codes"
	"google.golang.org/grpc/status"

	"ecommerce-api/internal/domain"
)

const productsCollection = "products"

type FirestoreProductRepo struct {
	client *firestore.Client
	ctx    context.Context
}

func NewFirestoreClient(ctx context.Context, projectID string) (*firestore.Client, error) {
	if projectID == "" {
		return nil, fmt.Errorf("FIRESTORE_PROJECT_ID vacio")
	}
	return firestore.NewClient(ctx, projectID)
}

func NewFirestoreProductRepo(ctx context.Context, client *firestore.Client) *FirestoreProductRepo {
	return &FirestoreProductRepo{client: client, ctx: ctx}
}

func (r *FirestoreProductRepo) SeedIfEmpty(seed []domain.Product) error {
	iter := r.client.Collection(productsCollection).Limit(1).Documents(r.ctx)
	defer iter.Stop()

	_, err := iter.Next()
	if err == nil {
		return nil
	}
	if !errors.Is(err, iterator.Done) {
		return err
	}

	batch := r.client.Batch()
	for _, p := range seed {
		docRef := r.client.Collection(productsCollection).Doc(strconv.Itoa(p.ID))
		batch.Set(docRef, p)
	}

	_, err = batch.Commit(r.ctx)
	return err
}

func (r *FirestoreProductRepo) List() []domain.Product {
	iter := r.client.Collection(productsCollection).Documents(r.ctx)
	defer iter.Stop()

	out := []domain.Product{}
	for {
		doc, err := iter.Next()
		if errors.Is(err, iterator.Done) {
			break
		}
		if err != nil {
			return out
		}

		var p domain.Product
		if err := doc.DataTo(&p); err != nil {
			continue
		}
		out = append(out, p)
	}

	return out
}

func (r *FirestoreProductRepo) FindByID(id int) (domain.Product, error) {
	docRef := r.client.Collection(productsCollection).Doc(strconv.Itoa(id))

	snap, err := docRef.Get(r.ctx)
	if err != nil {
		if status.Code(err) == codes.NotFound {
			return domain.Product{}, ErrProductNotFound
		}
		return domain.Product{}, err
	}

	var p domain.Product
	if err := snap.DataTo(&p); err != nil {
		return domain.Product{}, err
	}

	return p, nil
}

func (r *FirestoreProductRepo) DecreaseStock(id, qty int) error {
	docRef := r.client.Collection(productsCollection).Doc(strconv.Itoa(id))

	return r.client.RunTransaction(r.ctx, func(ctx context.Context, tx *firestore.Transaction) error {
		snap, err := tx.Get(docRef)
		if err != nil {
			if status.Code(err) == codes.NotFound {
				return ErrProductNotFound
			}
			return err
		}

		var p domain.Product
		if err := snap.DataTo(&p); err != nil {
			return err
		}
		if p.Stock < qty {
			return ErrInsufficientStock
		}

		return tx.Update(docRef, []firestore.Update{
			{Path: "stock", Value: p.Stock - qty},
		})
	})
}

func (r *FirestoreProductRepo) IncreaseStock(id, qty int) error {
	docRef := r.client.Collection(productsCollection).Doc(strconv.Itoa(id))

	return r.client.RunTransaction(r.ctx, func(ctx context.Context, tx *firestore.Transaction) error {
		snap, err := tx.Get(docRef)
		if err != nil {
			if status.Code(err) == codes.NotFound {
				return ErrProductNotFound
			}
			return err
		}

		var p domain.Product
		if err := snap.DataTo(&p); err != nil {
			return err
		}

		return tx.Update(docRef, []firestore.Update{
			{Path: "stock", Value: p.Stock + qty},
		})
	})
}
