import type { Request, Response } from 'express';
import { chatService } from '../services/chat.services';
import z from 'zod';

//chat schema zod
//implementation detail
const chatSchema = z.object({
   prompt: z
      .string()
      .trim()
      .min(1, 'Prompt is required')
      .max(1000, 'Prompt is too long'),
   conversationId: z.string().uuid(),
});

//public interface
export const chatController = {
   async sendMessage(req: Request, res: Response) {
      const parseResult = chatSchema.safeParse(req.body); // Validate the incoming request body
      if (!parseResult.success) {
         res.status(400).json(parseResult.error.format());
         return;
      }

      console.log('Request body:', req.body); // Add this line to inspect the incoming data

      try {
         const { prompt, conversationId } = req.body;
         const response = await chatService.sendMessage(prompt, conversationId);

         res.json({ message: response.message });
      } catch (error) {
         res.status(500).json({
            error: 'An error occurred while processing your request.',
         });
      }
   },
};
