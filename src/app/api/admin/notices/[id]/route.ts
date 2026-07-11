import { contentConfig } from "@/lib/content/config";
import { createContentItemHandlers } from "@/lib/api/content-handlers";

export const { PUT, DELETE } = createContentItemHandlers(contentConfig.notices);
