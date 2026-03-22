import StarRating from './StarRating';
import { useMutation, useQuery } from '@tanstack/react-query';
import { HiSparkles } from 'react-icons/hi2';
import { Button } from '../ui/button';
import ReviewSkeleton from './ReviewSkeleton';
import {
   reviewsApi,
   type GetReviewsResponse,
   type SummarizeResponse,
} from './reviewsApi';

type Props = {
   productId: number;
};

const ReviewList = ({ productId }: Props) => {
   const {
      mutate: handleSummarize,
      isPending: isSummarizing,
      isError: isSummaryError,
      data: summarizeResponse,
   } = useMutation<SummarizeResponse>({
      mutationKey: ['summarize', productId],
      mutationFn: () => reviewsApi.summarizeReviews(productId),
   });

   const {
      data: reviewData,
      isLoading,
      error,
   } = useQuery<GetReviewsResponse>({
      queryKey: ['reviews', productId],
      queryFn: () => reviewsApi.fetchReviews(productId),
   });

   if (error) {
      return (
         <div className="text-red-500">Could not fetch reviews, try again!</div>
      );
   }

   if (isLoading) {
      return (
         <div className="flex flex-col gap-5">
            {Array.from({ length: 3 }).map((_, i) => (
               <div key={i}>
                  <ReviewSkeleton />
               </div>
            ))}
         </div>
      );
   }

   if (!reviewData?.reviews.length) {
      return null;
   }

   const reviewSummary = summarizeResponse?.summary || reviewData.summary;

   return (
      <div>
         <div className="mb-5">
            {reviewSummary ? (
               <p className="font-semibold">{reviewSummary}</p>
            ) : (
               <div>
                  <Button
                     onClick={() => handleSummarize()}
                     className="cursor-pointer font-semibold"
                     disabled={isSummarizing}
                  >
                     <HiSparkles /> Summarize
                  </Button>
                  {isSummarizing && (
                     <div className="py-2">
                        <ReviewSkeleton />
                     </div>
                  )}
                  {isSummaryError && (
                     <div className="text-red-500 mt-2">
                        Failed to summarize reviews. Try again!
                     </div>
                  )}
               </div>
            )}
         </div>
         <div className="flex flex-col gap-5">
            {reviewData?.reviews.map((review) => (
               <div key={review.id}>
                  <div className="font-semibold">{review.author}</div>
                  <div>
                     <StarRating value={review.rating} />
                  </div>
                  <p className="py-2">{review.content}</p>
               </div>
            ))}
         </div>
      </div>
   );
};

export default ReviewList;
