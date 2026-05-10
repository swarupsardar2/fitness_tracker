// Mock Supabase client for development
// All data operations use localStorage and mock data

export const supabase = {
  auth: {
    signInWithPassword: async () => ({ error: null }),
    signUp: async () => ({ error: null }),
    signOut: async () => ({ error: null }),
  },
  from: () => (({
    select: () => ({
      eq: () => ({
        single: () => ({ data: null, error: null }),
        then: (fn: any) => Promise.resolve(fn({ data: null })),
      }),
      order: () => ({
        limit: () => ({
          then: (fn: any) => Promise.resolve(fn({ data: [] })),
        }),
      }),
      then: (fn: any) => Promise.resolve(fn({ data: [] })),
    }),
    insert: () => ({ error: null }),
    update: () => ({ error: null }),
  })),
  functions: {
    invoke: async () => ({ data: null, error: null }),
  },
};