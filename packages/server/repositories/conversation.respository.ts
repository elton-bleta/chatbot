//implementation detail
const conversationHistory = new Map<string, string>();

export const conversationRepository = {
   getLastResponseId(conversationId: string) {
      return conversationHistory.get(conversationId);
   },
   setLastResponseId(conversationId: string, responseId: string) {
      conversationHistory.set(conversationId, responseId);
   },
};

// //export public interface
// export function getLastResponseId(conversationId: string) {
//    return conversationHistory.get(conversationId);
// }

// export function setLastResponseId(conversationId: string, responseId: string) {
//    conversationHistory.set(conversationId, responseId);
// }
