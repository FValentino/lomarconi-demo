import type { HomeContent } from "@/backend/entities/HomeContent";
import type { HomeContentDTO } from "@/backend/types/home-content.type";

export function mapHomeContentToDTO(row: HomeContent): HomeContentDTO {
  return {
    content: row.content ?? {},
    updated_at: row.updated_at ?? null,
  };
}
