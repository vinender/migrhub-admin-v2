# MigraHub Admin Dashboard

Administrative dashboard for MigraHub - Comprehensive management interface for visa applications and user administration.

## Features

- **Application Management**: Review, approve, and manage visa applications
- **User Management**: Manage user accounts, roles, and permissions
- **Analytics Dashboard**: Real-time statistics and insights
- **Document Verification**: Review and verify uploaded documents
- **Payment Tracking**: Monitor payment transactions and refunds
- **Communication Center**: Send notifications and messages to users
- **Risk Assessment**: Review and adjust risk assessment scores
- **System Settings**: Configure platform settings and parameters

## Tech Stack

- **Next.js 14** - React framework with App Router
- **TypeScript** - Type-safe development
- **Tailwind CSS** - Utility-first CSS framework
- **Shadcn/UI** - Modern UI component library
- **React Query** - Data fetching and state management
- **React Hook Form** - Form management
- **Recharts** - Data visualization
- **Socket.IO Client** - Real-time updates
- **Next-Auth** - Authentication

## Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn
- Backend API running on port 5000 or 5555

### Installation

1. Clone the repository
```bash
git clone https://github.com/vinender/migrhub-admin-v2.git
cd migrhub-admin-v2
```

2. Install dependencies
```bash
npm install
```

3. Set up environment variables
```bash
cp .env.local.example .env.local
```

4. Update `.env.local` with your configuration:
```env
NEXT_PUBLIC_API_URL=http://localhost:5555
NEXT_PUBLIC_SOCKET_URL=http://localhost:5555
NEXTAUTH_URL=http://localhost:3006
NEXTAUTH_SECRET=your-admin-secret-key
```

5. Run the development server
```bash
npm run dev
# or for specific port
PORT=3006 npm run dev
```

Open [http://localhost:3006](http://localhost:3006) to view the admin dashboard.

## Project Structure

```
admin/
├── app/                    # Next.js App Router pages
│   ├── (auth)/            # Authentication pages
│   ├── dashboard/         # Main dashboard
│   ├── applications/      # Application management
│   ├── users/            # User management
│   ├── payments/         # Payment tracking
│   ├── documents/        # Document verification
│   ├── settings/         # System settings
│   └── layout.tsx        # Root layout
├── components/           # React components
│   ├── dashboard/       # Dashboard widgets
│   ├── tables/          # Data tables
│   ├── charts/          # Data visualizations
│   ├── forms/           # Form components
│   └── ui/              # UI components
├── lib/                 # Utilities and helpers
│   ├── api/            # API client functions
│   ├── hooks/          # Custom React hooks
│   └── utils/          # Utility functions
├── styles/             # Global styles
├── public/             # Static assets
└── types/              # TypeScript definitions
```

## Key Features

### Dashboard Overview
- Real-time application statistics
- Revenue tracking
- User growth metrics
- System health monitoring
- Recent activity feed

### Application Management
- Filter and search applications
- Review application details
- Approve/reject applications
- Add admin comments
- Track application history
- Bulk operations

### User Management
- View user profiles
- Edit user details
- Manage user roles (Admin, Agent, User)
- Account suspension/activation
- Password reset
- Activity logs

### Document Verification
- View uploaded documents
- Verify document authenticity
- Mark documents as verified/rejected
- Request additional documents
- Document history tracking

### Payment Management
- View payment transactions
- Process refunds
- Payment reconciliation
- Generate financial reports
- Export transaction data

### Analytics & Reports
- Application trends
- Revenue analytics
- User demographics
- Geographic distribution
- Custom date ranges
- Export reports

## Security Features

- Role-based access control (RBAC)
- JWT authentication
- Session management
- Audit logging
- IP whitelisting (optional)
- Two-factor authentication (optional)

## API Integration

The admin dashboard integrates with the backend API for:
- Authentication (`/api/v1/auth/admin-login`)
- Applications (`/api/v1/admin/applications`)
- Users (`/api/v1/admin/users`)
- Documents (`/api/v1/admin/documents`)
- Payments (`/api/v1/admin/payments`)
- Analytics (`/api/v1/admin/analytics`)
- Settings (`/api/v1/admin/settings`)

## Scripts

```bash
npm run dev        # Start development server
npm run build      # Build for production
npm run start      # Start production server
npm run lint       # Run ESLint
npm run type-check # Run TypeScript compiler
```

## Environment Variables

```env
# API Configuration
NEXT_PUBLIC_API_URL=http://localhost:5555
NEXT_PUBLIC_SOCKET_URL=http://localhost:5555

# Authentication
NEXTAUTH_URL=http://localhost:3006
NEXTAUTH_SECRET=your-admin-secret-key

# Admin Configuration
NEXT_PUBLIC_ADMIN_EMAIL=admin@migrahub.com
NEXT_PUBLIC_SUPPORT_EMAIL=support@migrahub.com

# Feature Flags
NEXT_PUBLIC_ENABLE_ANALYTICS=true
NEXT_PUBLIC_ENABLE_EXPORTS=true
NEXT_PUBLIC_ENABLE_BULK_OPERATIONS=true
```

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Deployment

### Production Build
```bash
npm run build
npm run start
```

### Docker Deployment
```bash
docker build -t migrahub-admin .
docker run -p 3006:3006 migrahub-admin
```

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## License

This project is proprietary and confidential.

## Support

For support, contact the development team or email admin@migrahub.com