import { reviewRespository } from '../repositories/review.respository';
import { llmClient } from '../llm/client';
import template from '../prompts/summarize-reviews.txt';

export const reviewServices = {
   async summarizeReviews(productId: number): Promise<string> {
      const existingSummary =
         await reviewRespository.getReviewSummary(productId);
      if (existingSummary) {
         return existingSummary;
      }
      // Get the last 10 revies for the product
      const revies = await reviewRespository.getReviews(productId, 10);

      const joinedRevies = revies.map((r) => r.content).join('\n\n');
      const prompt = template.replace('{{reviews}}', joinedRevies);
      const { text: summary } = await llmClient.generateText({
         model: 'gpt-4o-mini',
         prompt,
         temperature: 0.2,
         maxTokens: 500,
      });
      await reviewRespository.storeReviewSummary(productId, summary);
      return summary;
   },
};
