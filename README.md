# GTMC - Group Thrift Management Cooperative

A comprehensive digital platform for managing contributions, loans, investments, withdrawals, and marketplace operations within a cooperative or financial group.

## Features

### User Features
- **Authentication**: Secure email/password authentication with Supabase
- **Dashboard**: Real-time financial overview with key metrics
- **Contributions**: Track daily, weekly, and monthly contributions
- **Loans**: Apply for loans with different types and durations
- **Investments**: Access investment plans and track returns
- **Transactions**: Complete transaction history
- **Withdrawals**: Request withdrawals (with 2-year minimum service requirement)
- **Marketplace**: Browse and purchase cooperative-approved items
- **Settings**: Manage profile and account preferences

### Admin Features
- **Dashboard**: System-wide overview with key statistics
- **User Management**: View, search, and manage member status
- **Loan Management**: Review and approve/reject loan applications
- **Investment Management**: Create and manage investment plans
- **Withdrawal Management**: Review and approve withdrawal requests
- **Marketplace Management**: Upload, edit, and manage marketplace items
- **Reports**: Analytics and financial reporting

## Tech Stack

- **Framework**: Next.js 16 (App Router)
- **Database**: Supabase (PostgreSQL)
- **Authentication**: Supabase Auth
- **Styling**: Tailwind CSS v4
- **UI Components**: shadcn/ui
- **Language**: TypeScript

## Getting Started

### Prerequisites
- Node.js 18+
- Supabase account
- Environment variables set up

### Environment Variables

\`\`\`env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key
\`\`\`

### Installation

1. Clone the repository
2. Install dependencies:
   \`\`\`bash
   npm install
   \`\`\`

3. Run the database migrations (from the scripts folder):
   - Run `001_create_gtmc_schema.sql`
   - Run `002_create_profile_trigger.sql`
   - Run `003_seed_demo_data.sql`

4. Start the development server:
   \`\`\`bash
   npm run dev
   \`\`\`

5. Open [http://localhost:3000](http://localhost:3000) in your browser

## Demo Credentials

- **User Account**: user@example.com / password
- **Admin Account**: admin@example.com / password

## Project Structure

\`\`\`
app/
├── auth/                    # Authentication pages
├── user/                    # User dashboard and features
│   ├── dashboard/
│   ├── contributions/
│   ├── loans/
│   ├── investments/
│   ├── transactions/
│   ├── withdrawals/
│   ├── marketplace/
│   └── settings/
├── admin/                   # Admin dashboard and management
│   ├── dashboard/
│   ├── users/
│   ├── loans/
│   ├── investments/
│   ├── marketplace/
│   ├── withdrawals/
│   └── settings/
components/
├── ui/                      # shadcn/ui components
├── user/                    # User-specific components
└── admin/                   # Admin-specific components
lib/
├── supabase/               # Supabase client setup
scripts/
├── 001_create_gtmc_schema.sql      # Database schema
├── 002_create_profile_trigger.sql  # Auto-create profiles
└── 003_seed_demo_data.sql          # Demo data
\`\`\`

## Database Schema

The application uses the following main tables:

- **profiles**: User profiles (extends auth.users)
- **contributions**: Member contributions
- **loans**: Loan applications and tracking
- **loan_guarantors**: Guarantor relationships
- **investments**: User investments
- **investment_plans**: Available investment plans
- **withdrawals**: Withdrawal requests
- **transactions**: All financial transactions
- **bank_accounts**: Linked bank accounts
- **marketplace_items**: Marketplace products
- **marketplace_purchases**: Purchase records
- **system_settings**: System configuration

All tables have Row Level Security (RLS) enabled for data protection.

## Row Level Security (RLS)

The application enforces RLS policies to ensure:
- Users can only access their own data
- Admins have full access to all data
- Marketplace items are publicly viewable

## Deployment

The application can be deployed to Vercel:

1. Push your code to GitHub
2. Connect your GitHub repository to Vercel
3. Add environment variables in Vercel dashboard
4. Deploy

## Support

For issues or questions, please refer to the Figma design document or contact support.

## License

This project is confidential and proprietary.
