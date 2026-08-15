# VisionUp - Eye Exercises & Vision Training App

A modern web application for eye health and vision improvement through AI-powered exercises and training plans.

## Features

- 📚 **50+ Professional Eye Exercises** - Designed by ophthalmologists
- 🤖 **AI Personalization** - Tailored training plans for your needs
- 📊 **Progress Tracking** - Monitor vision improvement over time
- ⏰ **Daily Reminders** - Stay consistent with guided sessions
- 🆓 **Free to Start** - Access basic exercises at no cost

## Getting Started

### Prerequisites
- Node.js 18+
- npm or yarn

### Installation

```bash
# Clone the repository
git clone https://github.com/coresheelsoft/visionup.git
cd visionup

# Install dependencies
npm install

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view it in the browser.

### Build for Production

```bash
npm run build
npm start
```

## Project Structure

```
visionup/
├── app/
│   ├── layout.tsx          # Root layout
│   ├── page.tsx            # Home page
│   ├── exercises/          # Exercises library
│   ├── dashboard/          # User dashboard
│   ├── about/              # About page
│   └── globals.css         # Global styles
├── public/                 # Static files
├── package.json            # Dependencies
├── tsconfig.json           # TypeScript config
├── next.config.js          # Next.js config
└── README.md               # Documentation
```

## Technology Stack

- **Frontend**: Next.js 14, React 18, TypeScript
- **Styling**: Tailwind CSS
- **Deployment**: Vercel

## Development

### Key Areas to Develop

1. **Exercise Database** - Build comprehensive exercise library with animations
2. **User Authentication** - Add user signup/login system
3. **Backend API** - Create API for exercise data and progress tracking
4. **AI Personalization** - Implement ML model for personalized recommendations
5. **Mobile Responsiveness** - Optimize for all screen sizes
6. **Analytics** - Add progress tracking and detailed analytics

### Running Tests

```bash
npm test
```

### Linting

```bash
npm run lint
```

## Deployment

The app is automatically deployed to Vercel whenever you push to the `main` branch.

**Live URL**: https://visionup-ai-prenuer.vercel.app

## Support

For questions or support: support@visionup.me

## Disclaimer

VisionUp is a wellness tool, not a medical device. Consult your eye doctor before starting any vision training program.

## License

MIT

---

**Created for VisionUp by CoreSheel Soft**
