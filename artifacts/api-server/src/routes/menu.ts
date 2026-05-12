import { Router, type IRouter } from "express";
import { eq, asc } from "drizzle-orm";
import { db, menuItemsTable } from "@workspace/db";
import {
  ListMenuItemsQueryParams,
  GetMenuItemParams,
} from "@workspace/api-zod";

const router: IRouter = Router();

router.get("/menu", async (req, res): Promise<void> => {
  const query = ListMenuItemsQueryParams.safeParse(req.query);
  let items;
  if (query.success && query.data.category) {
    items = await db
      .select()
      .from(menuItemsTable)
      .where(eq(menuItemsTable.category, query.data.category))
      .orderBy(asc(menuItemsTable.id));
  } else {
    items = await db.select().from(menuItemsTable).orderBy(asc(menuItemsTable.id));
  }
  res.json(items.map((item) => ({
    ...item,
    imageUrl: item.imageUrl ?? null,
    isSpicy: item.isSpicy ?? false,
  })));
});

router.get("/menu/featured", async (_req, res): Promise<void> => {
  const items = await db
    .select()
    .from(menuItemsTable)
    .where(eq(menuItemsTable.isFeatured, true));
  res.json(items.map((item) => ({
    ...item,
    imageUrl: item.imageUrl ?? null,
    isSpicy: item.isSpicy ?? false,
  })));
});

router.get("/menu/categories", async (_req, res): Promise<void> => {
  const items = await db.select({ category: menuItemsTable.category }).from(menuItemsTable);
  const categories = [...new Set(items.map((i) => i.category))];
  res.json(categories);
});

router.get("/menu/:id", async (req, res): Promise<void> => {
  const raw = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
  const params = GetMenuItemParams.safeParse({ id: parseInt(raw, 10) });
  if (!params.success) {
    res.status(400).json({ error: params.error.message });
    return;
  }
  const [item] = await db
    .select()
    .from(menuItemsTable)
    .where(eq(menuItemsTable.id, params.data.id));
  if (!item) {
    res.status(404).json({ error: "Menu item not found" });
    return;
  }
  res.json({ ...item, imageUrl: item.imageUrl ?? null, isSpicy: item.isSpicy ?? false });
});

export default router;
