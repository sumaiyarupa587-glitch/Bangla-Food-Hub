import { Router, type IRouter } from "express";
import { eq } from "drizzle-orm";
import { db, ordersTable, menuItemsTable } from "@workspace/db";
import {
  CreateOrderBody,
  GetOrderParams,
} from "@workspace/api-zod";

const router: IRouter = Router();

router.get("/orders", async (_req, res): Promise<void> => {
  const orders = await db.select().from(ordersTable).orderBy(ordersTable.createdAt);
  res.json(orders.map((o) => ({ ...o, notes: o.notes ?? null, createdAt: o.createdAt.toISOString() })));
});

router.post("/orders", async (req, res): Promise<void> => {
  const parsed = CreateOrderBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }

  const { customerName, customerPhone, deliveryAddress, items, notes } = parsed.data;

  const menuIds = items.map((i) => i.menuItemId);
  const menuItems = await db.select().from(menuItemsTable).where(
    menuIds.length > 0 ? eq(menuItemsTable.id, menuIds[0]) : eq(menuItemsTable.id, 0)
  );

  const allMenuItems = await db.select().from(menuItemsTable);
  const menuMap = new Map(allMenuItems.map((m) => [m.id, m]));

  let totalAmount = 0;
  const orderItems = items.map((i) => {
    const menuItem = menuMap.get(i.menuItemId);
    const price = menuItem ? menuItem.price : 0;
    const name = menuItem ? menuItem.name : "Unknown";
    totalAmount += price * i.quantity;
    return { menuItemId: i.menuItemId, name, quantity: i.quantity, price };
  });

  const [order] = await db.insert(ordersTable).values({
    customerName,
    customerPhone,
    deliveryAddress,
    items: orderItems,
    totalAmount,
    status: "pending",
    notes: notes ?? null,
  }).returning();

  res.status(201).json({ ...order, notes: order.notes ?? null, createdAt: order.createdAt.toISOString() });
});

router.get("/orders/:id", async (req, res): Promise<void> => {
  const raw = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
  const params = GetOrderParams.safeParse({ id: parseInt(raw, 10) });
  if (!params.success) {
    res.status(400).json({ error: params.error.message });
    return;
  }
  const [order] = await db.select().from(ordersTable).where(eq(ordersTable.id, params.data.id));
  if (!order) {
    res.status(404).json({ error: "Order not found" });
    return;
  }
  res.json({ ...order, notes: order.notes ?? null, createdAt: order.createdAt.toISOString() });
});

export default router;
