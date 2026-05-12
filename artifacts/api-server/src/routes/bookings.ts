import { Router, type IRouter } from "express";
import { eq } from "drizzle-orm";
import { db, bookingsTable } from "@workspace/db";
import {
  CreateBookingBody,
  GetBookingParams,
  CancelBookingParams,
} from "@workspace/api-zod";

const router: IRouter = Router();

router.get("/bookings", async (_req, res): Promise<void> => {
  const bookings = await db.select().from(bookingsTable).orderBy(bookingsTable.createdAt);
  res.json(bookings.map((b) => ({
    ...b,
    customerEmail: b.customerEmail ?? null,
    notes: b.notes ?? null,
    createdAt: b.createdAt.toISOString(),
  })));
});

router.post("/bookings", async (req, res): Promise<void> => {
  const parsed = CreateBookingBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }

  const { customerName, customerPhone, customerEmail, date, time, guests, notes } = parsed.data;

  const [booking] = await db.insert(bookingsTable).values({
    customerName,
    customerPhone,
    customerEmail: customerEmail ?? null,
    date,
    time,
    guests,
    status: "pending",
    notes: notes ?? null,
  }).returning();

  res.status(201).json({
    ...booking,
    customerEmail: booking.customerEmail ?? null,
    notes: booking.notes ?? null,
    createdAt: booking.createdAt.toISOString(),
  });
});

router.get("/bookings/:id", async (req, res): Promise<void> => {
  const raw = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
  const params = GetBookingParams.safeParse({ id: parseInt(raw, 10) });
  if (!params.success) {
    res.status(400).json({ error: params.error.message });
    return;
  }
  const [booking] = await db.select().from(bookingsTable).where(eq(bookingsTable.id, params.data.id));
  if (!booking) {
    res.status(404).json({ error: "Booking not found" });
    return;
  }
  res.json({
    ...booking,
    customerEmail: booking.customerEmail ?? null,
    notes: booking.notes ?? null,
    createdAt: booking.createdAt.toISOString(),
  });
});

router.delete("/bookings/:id", async (req, res): Promise<void> => {
  const raw = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
  const params = CancelBookingParams.safeParse({ id: parseInt(raw, 10) });
  if (!params.success) {
    res.status(400).json({ error: params.error.message });
    return;
  }
  const [booking] = await db
    .update(bookingsTable)
    .set({ status: "cancelled" })
    .where(eq(bookingsTable.id, params.data.id))
    .returning();
  if (!booking) {
    res.status(404).json({ error: "Booking not found" });
    return;
  }
  res.json({
    ...booking,
    customerEmail: booking.customerEmail ?? null,
    notes: booking.notes ?? null,
    createdAt: booking.createdAt.toISOString(),
  });
});

export default router;
