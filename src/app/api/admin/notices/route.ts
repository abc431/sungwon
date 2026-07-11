import { contentConfig } from "@/lib/content/config";
import { createContentCollectionHandlers } from "@/lib/api/content-handlers";

export const { POST } = createContentCollectionHandlers(contentConfig.notices);
