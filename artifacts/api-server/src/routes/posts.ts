import { Router, type IRouter } from "express";
import { eq, desc } from "drizzle-orm";
import { db, postsTable } from "@workspace/db";
import {
  GetPostsQueryParams,
  GetPostsResponse,
  GetPostParams,
  GetPostResponse,
} from "@workspace/api-zod";

const router: IRouter = Router();

router.get("/posts", async (req, res): Promise<void> => {
  const queryParsed = GetPostsQueryParams.safeParse(req.query);
  if (!queryParsed.success) {
    res.status(400).json({ error: queryParsed.error.message });
    return;
  }

  const { category, limit } = queryParsed.data;

  let query = db.select().from(postsTable).orderBy(desc(postsTable.postedAt)).$dynamic();

  if (category && category !== "all") {
    const catMap: Record<string, string> = {
      events: "events",
      social_work: "social_work",
      campaign: "campaign",
      photos: "general",
      videos: "general",
    };
    const dbCategory = catMap[category];
    if (dbCategory) {
      query = query.where(eq(postsTable.category, dbCategory));
    }
  }

  if (limit) {
    query = query.limit(limit);
  }

  const posts = await query;

  if (category === "photos") {
    const filtered = posts.filter((p) => p.mediaType === "photo");
    res.json(GetPostsResponse.parse(filtered));
    return;
  }
  if (category === "videos") {
    const filtered = posts.filter((p) => p.mediaType === "video");
    res.json(GetPostsResponse.parse(filtered));
    return;
  }

  res.json(GetPostsResponse.parse(posts));
});

router.get("/posts/:id", async (req, res): Promise<void> => {
  const raw = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
  const params = GetPostParams.safeParse({ id: parseInt(raw, 10) });
  if (!params.success) {
    res.status(400).json({ error: params.error.message });
    return;
  }

  const [post] = await db
    .select()
    .from(postsTable)
    .where(eq(postsTable.id, params.data.id));

  if (!post) {
    res.status(404).json({ error: "Post not found" });
    return;
  }

  res.json(GetPostResponse.parse(post));
});

export default router;
