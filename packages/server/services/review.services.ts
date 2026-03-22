import { reviewRespository } from '../repositories/review.respository';
import { llmClient } from '../llm/client';

export const reviewServices = {
   async summarizeReviews(productId: number): Promise<string> {
      const existingSummary =
         await reviewRespository.getReviewSummary(productId);
      if (existingSummary) {
         return existingSummary;
      }
      // Get the last 10 revies for the product
      const reviews = await reviewRespository.getReviews(productId, 10);

      const joinedReviews = reviews.map((r) => r.content).join('\n\n');

      const summary = await llmClient.summarizeReviews(joinedReviews);

      await reviewRespository.storeReviewSummary(productId, summary);
      return summary;
   },
};
