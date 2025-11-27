// Mock Supabase client for frontend development
export function createClient() {
  const mockUser = {
    id: "dev-user-id",
    email: "dev@example.com",
    user_metadata: {},
  }

  // Helper to create a query builder that returns promises
  const createQueryBuilder = (table: string, filters: any[] = []) => {
    const state: any = {
      filters: [...filters],
      orderBy: null,
      limit: null,
    }

    const builder: any = {
      eq: (col: string, val: any) => {
        state.filters.push({ type: "eq", col, val })
        return builder
      },
      order: (col: string, options?: any) => {
        state.orderBy = { col, options }
        return builder
      },
      limit: (num: number) => {
        state.limit = num
        return builder
      },
      single: async () => {
        state.filters.push({ type: "single" })
        let data = getMockData(table, state.filters)
        if (Array.isArray(data)) {
          data = data[0] || null
        }
        return { data, error: null }
      },
    }

    // Make builder thenable (awaitable)
    builder.then = async (resolve: any, reject?: any) => {
      try {
        let data = getMockData(table, state.filters)
        
        // Check if this is a single query by looking for the "single" filter
        const isSingleQuery = state.filters.some((f: any) => f.type === "single")
        
        // Apply filters
        if (state.filters.length > 0 && Array.isArray(data)) {
          data = data.filter((item: any) => {
            return state.filters.every((filter: any) => {
              if (filter.type === "eq") {
                return item[filter.col] === filter.val
              }
              return true
            })
          })
        }
        
        if (state.orderBy && Array.isArray(data)) {
          if (data.length > 0 && data[0].created_at) {
            data = [...data].sort((a, b) => {
              const aDate = new Date(a.created_at).getTime()
              const bDate = new Date(b.created_at).getTime()
              const ascending = state.orderBy.options?.ascending !== false
              return ascending ? bDate - aDate : aDate - bDate
            })
          }
        }
        
        if (state.limit && Array.isArray(data)) {
          data = data.slice(0, state.limit)
        }
        
        // Ensure we always return an array for list queries
        if (!isSingleQuery && !Array.isArray(data)) {
          data = []
        }
        
        const result = { data, error: null }
        if (resolve) {
          return await resolve(result)
        }
        return result
      } catch (error) {
        if (reject) return await reject(error)
        throw error
      }
    }

    builder.catch = async (reject: any) => {
      return builder.then(null, reject)
    }

    return builder
  }

  return {
    auth: {
      getUser: async () => ({
        data: { user: mockUser },
        error: null,
      }),
      getSession: async () => ({
        data: { session: null },
        error: null,
      }),
      signInWithPassword: async () => ({
        data: { user: mockUser, session: null },
        error: null,
      }),
      signUp: async () => ({
        data: { user: mockUser, session: null },
        error: null,
      }),
      signOut: async () => ({ error: null }),
    },
    from: (table: string) => ({
      select: (cols?: string) => createQueryBuilder(table),
      insert: (data: any) => ({
        select: () => Promise.resolve({ data: [data], error: null }),
      }),
      update: (_data: any) => ({
        eq: () => Promise.resolve({ data: [], error: null }),
      }),
    }),
  } as any
}

function getMockData(table: string, filters: any[] = []): any {
  const now = new Date().toISOString()
  const userId = "dev-user-id"

  switch (table) {
    case "profiles":
      // Check if this is a single query (has .single() call)
      const isSingleQuery = filters.some((f: any) => f.type === "single")
      if (isSingleQuery) {
        return {
          id: userId,
          email: "dev@example.com",
          first_name: "John",
          last_name: "Doe",
          role: "user",
          contribution_target: 20000,
          years_in_service: 2,
          total_loan_limit: 120000,
        }
      }
      // Return array for list queries
      return [
        {
          id: userId,
          email: "dev@example.com",
          first_name: "John",
          last_name: "Doe",
          role: "user",
          contribution_target: 20000,
          years_in_service: 2,
          total_loan_limit: 120000,
        },
        {
          id: "user-2",
          email: "jane@example.com",
          first_name: "Jane",
          last_name: "Smith",
          role: "user",
          contribution_target: 20000,
          years_in_service: 1,
          total_loan_limit: 100000,
        },
        {
          id: "user-3",
          email: "bob@example.com",
          first_name: "Bob",
          last_name: "Johnson",
          role: "user",
          contribution_target: 20000,
          years_in_service: 3,
          total_loan_limit: 150000,
        },
      ]
    case "contributions":
      return [
        {
          id: "1",
          user_id: userId,
          amount: "5000",
          status: "confirmed",
          created_at: now,
        },
        {
          id: "2",
          user_id: userId,
          amount: "3000",
          status: "confirmed",
          created_at: new Date(Date.now() - 86400000).toISOString(),
        },
      ]
    case "investments":
      return [
        {
          id: "1",
          user_id: userId,
          amount: "10000",
          plan_id: "1",
          status: "active",
          created_at: now,
          last_charge_date: now,
          plan: {
            name: "Basic Investment Plan",
          },
        },
      ]
    case "investment_plans":
      return [
        {
          id: "1",
          name: "Basic Plan",
          interest_rate: "5",
          min_amount: "5000",
          status: "active",
        },
        {
          id: "2",
          name: "Premium Plan",
          interest_rate: "8",
          min_amount: "10000",
          status: "active",
        },
      ]
    case "transactions":
      return [
        {
          id: "1",
          user_id: userId,
          transaction_type: "deposit",
          amount: "5000",
          description: "Monthly contribution",
          created_at: now,
        },
        {
          id: "2",
          user_id: userId,
          transaction_type: "withdrawal",
          amount: "2000",
          description: "Emergency withdrawal",
          created_at: new Date(Date.now() - 86400000).toISOString(),
        },
        {
          id: "3",
          user_id: userId,
          transaction_type: "deposit",
          amount: "3000",
          description: "Additional contribution",
          created_at: new Date(Date.now() - 172800000).toISOString(),
        },
      ]
    case "withdrawals":
      return [
        {
          id: "1",
          user_id: userId,
          amount: "5000",
          status: "pending",
          created_at: now,
        },
        {
          id: "2",
          user_id: userId,
          amount: "3000",
          status: "approved",
          created_at: new Date(Date.now() - 86400000).toISOString(),
        },
      ]
    case "guarantors":
      return []
    default:
      return []
  }
}
