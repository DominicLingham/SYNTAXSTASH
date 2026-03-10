export type PublicUserProfile = {
  id: string
  name: string
  username: string
  image: string | null
  bio: string | null
  createdAt: string
}

export type UserSearchResult = Pick<PublicUserProfile, 'id' | 'name' | 'username' | 'image' | 'bio'>
