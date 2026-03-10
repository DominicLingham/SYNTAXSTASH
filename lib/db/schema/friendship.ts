import { bigint, pgEnum, pgTable, text, unique, uuid } from 'drizzle-orm/pg-core'
import { user } from './auth'

export const friendshipStatusEnum = pgEnum('friendship_status', ['pending', 'accepted', 'blocked'])

export const friendship = pgTable('friendship', {
  id: uuid().primaryKey().defaultRandom(),
  requesterId: text('requester_id').notNull().references(() => user.id, { onDelete: 'cascade' }),
  addresseeId: text('addressee_id').notNull().references(() => user.id, { onDelete: 'cascade' }),
  status: friendshipStatusEnum('status').notNull().default('pending'),
  createdAt: bigint('created_at', { mode: 'number' }).notNull().$default(() => Date.now()),
  updatedAt: bigint('updated_at', { mode: 'number' }).notNull().$default(() => Date.now()).$onUpdate(() => Date.now()),
}, t => [unique().on(t.requesterId, t.addresseeId)])

export type SelectFriendship = typeof friendship.$inferSelect
export type InsertFriendship = typeof friendship.$inferInsert
