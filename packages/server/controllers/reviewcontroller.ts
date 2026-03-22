import type { Request, Response } from 'express';
import { reviewServices } from '../services/review.services';
import { productRepository } from '../repositories/product.repository';
import { reviewRespository } from '../repositories/review.respository';

export const reviewController = {
   async getReviews(req: Request, res: Response) {
      const productId = Number(req.params.id);

      if (isNaN(productId)) {
         return res.status(400).json({ error: 'Invalid product ID' });
      }

      const product = await productRepository.getProduct(productId);
      if (!product) {
         return res.status(404).json({ error: 'Product not found' });
      }

      const reviews = await reviewRespository.getReviews(productId);
      const summary = await reviewRespository.getReviewSummary(productId);
      res.json({
         reviews,
         summary,
      });
   },
   async summarizeReviews(req: Request, res: Response) {
      const productId = Number(req.params.id);

      if (isNaN(productId)) {
         return res.status(400).json({ error: 'Invalid product ID' });
      }

      const product = await productRepository.getProduct(productId);
      if (!product) {
         return res.status(404).json({ error: 'Product not found' });
      }

      const reviews = await reviewRespository.getReviews(productId, 1); // Warm up the reviews query
      if (reviews.length === 0) {
         return res
            .status(404)
            .json({ error: 'No reviews found for this product' });
      }

      const summary = await reviewServices.summarizeReviews(productId);
      res.json({ summary });
   },
};
