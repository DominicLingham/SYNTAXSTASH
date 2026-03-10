import { db } from '~/lib/db/db'
import defineAuthenticatedEventHandler from '~/utils/define-authenticated-event-handler'

export default defineAuthenticatedEventHandler(async (event) => {
  const username = getRouterParam(event, 'username')?.toLowerCase()

  if (!username) {
    return sendError(event, createError({
      statusCode: 400,
      statusMessage: 'Username is required',
    }))
  }

  try {
    const profileUser = await db.query.user.findFirst({
      where: (u, { eq }) => eq(u.username, username),
      columns: {
        id: true,
        name: true,
        username: true,
        image: true,
        bio: true,
        createdAt: true,
      },
    })

    if (!profileUser) {
      return sendError(event, createError({
        statusCode: 404,
        statusMessage: 'User not found',
      }))
    }

    return profileUser
  }
  catch {
    return sendError(event, createError({
      statusCode: 500,
      statusMessage: 'Failed to get profile',
    }))
  }
})
