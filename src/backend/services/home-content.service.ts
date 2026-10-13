import { mapHomeContentToDTO } from "@/backend/mappers/home-content.mapper";
import { HomeContentRepository } from "@/backend/repositories/home-content.repository";
import type { HomeContentDTO } from "@/backend/types/home-content.type";
import { homeContentSectionSchema, parseInput } from "@/backend/validation/input";

export class HomeContentService {
  static async get(tenantId: string): Promise<HomeContentDTO> {
    const row = await HomeContentRepository.getByTenant(tenantId);
    return row ? mapHomeContentToDTO(row) : { content: {}, updated_at: null };
  }

  // Merges ONLY the submitted section into `content`; the other sections stay untouched.
  static async updateSection(
    tenantId: string,
    section: string,
    data: unknown
  ): Promise<HomeContentDTO> {
    const payload = parseInput(homeContentSectionSchema, { section, data });
    const row = await HomeContentRepository.getByTenant(tenantId);
    const content: Record<string, unknown> = { ...(row?.content ?? {}) };
    content[payload.section] = payload.data;
    const saved = await HomeContentRepository.upsert(tenantId, content);
    return mapHomeContentToDTO(saved);
  }
}
