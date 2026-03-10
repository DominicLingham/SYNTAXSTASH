import { and, ilike, isNotNull, ne } from 'drizzle-orm'
import { db } from '~/lib/db/db'
import { user } from '~/lib/db/schema'
import defineAuthenticatedEventHandler from '~/utils/define-authenticated-event-handler'

export default defineAuthenticatedEventHandler(async (event) => {
  const { q } = getQuery(event)

  if (!q || typeof q !== 'string' || q.trim().length < 2)
    return []

  try {
    return await db
      .select({
        id: user.id,
        name: user.name,
        username: user.username,
        image: user.image,
        bio: user.bio,
      })
      .from(user)
      .where(and(
        isNotNull(user.username),
        ne(user.id, event.context.user.id),
        ilike(user.username, `%${q.trim()}%`),
      ))
      .limit(10)
  }
  catch {
    return sendError(event, createError({
      statusCode: 500,
      statusMessage: 'Search failed',
    }))
  }
})
