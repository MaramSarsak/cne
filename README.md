# Jordan Accessible Tourism Platform

A cutting-edge, smart, and accessible tourism web platform for all types of disabilities in Jordan, providing a fully personalized, safe, and engaging travel experience.

## 🌟 Features

### Core Functionality
- **Authentication System**: Secure login with National ID, Name, and Password
- **Personalized Dashboard**: Customized home screen with user-specific content
- **Interactive Carousel**: Auto-playing image carousel with accessibility features
- **Quick Access Grid**: 5 main sections with intuitive navigation
- **AI Chat Bot**: 24/7 support with text and voice interactions
- **Interactive Map**: Accessible locations with detailed information
- **Travel Planning**: Book trips and manage appointments
- **Multi-language Support**: Arabic and English languages

### Accessibility Features
- **WCAG 2.1 AA Compliant**: Full accessibility standards compliance
- **Keyboard Navigation**: Complete keyboard-only navigation support
- **Screen Reader Support**: Optimized for screen readers
- **High Contrast Mode**: Support for high contrast displays
- **Reduced Motion**: Respects user motion preferences
- **Focus Management**: Clear focus indicators and logical tab order
- **ARIA Labels**: Comprehensive ARIA attributes for assistive technologies

### User Experience
- **Mobile-First Design**: Responsive design optimized for all devices
- **Travel Buddy System**: Dedicated volunteers for personalized assistance
- **Rating System**: Rate and review travel buddies
- **Personalized Recommendations**: AI-powered suggestions based on user profile
- **Real-time Support**: Instant assistance through chat bot
- **Accessibility Mapping**: Detailed accessibility information for all locations

## 🚀 Getting Started

### Prerequisites
- Node.js 18.0 or higher
- npm or yarn package manager

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd orange
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

### First Time Setup

1. **Replace placeholder images**
   - Add your own images to `public/images/` directory
   - Recommended images: petra.jpg, dead-sea.jpg, wadi-rum.jpg, amman-citadel.jpg, jerash.jpg
   - Ensure images are optimized for web (WebP format recommended)

2. **Configure authentication**
   - The current implementation uses localStorage for demo purposes
   - To integrate with a real backend, update `lib/auth.ts`
   - Replace stub functions with actual API calls

3. **Customize content**
   - Update text content in components for your specific needs
   - Modify the FAQ section in `app/faq/page.tsx`
   - Customize the chat bot responses in `app/chat/page.tsx`

## 📁 Project Structure

```
orange/
├── app/                    # Next.js App Router pages
│   ├── layout.tsx         # Root layout with accessibility features
│   ├── page.tsx           # Home page (redirects to login/home)
│   ├── globals.css        # Global styles with accessibility focus
│   ├── login/             # Authentication pages
│   │   └── page.tsx
│   ├── home/              # Main dashboard
│   │   └── page.tsx
│   ├── main-unit/         # User dashboard
│   │   └── page.tsx
│   ├── appointments/      # Trip management
│   │   └── page.tsx
│   ├── faq/              # Help and support
│   │   └── page.tsx
│   ├── chat/             # AI assistant
│   │   └── page.tsx
│   └── guide/            # Interactive map and locations
│       └── page.tsx
├── components/           # Reusable React components
│   ├── LoginForm.tsx     # Accessible login form
│   ├── Carousel.tsx      # Image carousel with accessibility
│   ├── IconTile.tsx      # Navigation tiles
│   └── Header.tsx        # Site header with navigation
├── lib/                  # Utility functions
│   └── auth.ts          # Authentication helpers
├── public/              # Static assets
│   └── images/           # Image assets
└── README.md            # This file
```

## 🛠️ Technology Stack

- **Framework**: Next.js 14+ with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Icons**: Heroicons
- **Images**: Next.js Image optimization
- **Accessibility**: WCAG 2.1 AA compliant

## 🎨 Customization

### Changing Images
1. Replace images in `public/images/` directory
2. Update image references in `components/Carousel.tsx`
3. Ensure images are optimized for web performance

### Modifying Labels and Text
1. Update text content in respective component files
2. For multi-language support, implement a translation system
3. Update ARIA labels to match your content

### Integrating Real Authentication
1. Replace stub functions in `lib/auth.ts`
2. Implement proper API calls to your backend
3. Add proper error handling and validation
4. Implement secure session management

### Adding New Features
1. Create new pages in the `app/` directory
2. Add new components in the `components/` directory
3. Update navigation in `components/Header.tsx`
4. Ensure accessibility compliance for new features

## 🔧 Development

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

### Accessibility Testing

1. **Keyboard Navigation**
   - Test all interactive elements with Tab key
   - Ensure logical tab order
   - Verify focus indicators are visible

2. **Screen Reader Testing**
   - Use screen readers like NVDA, JAWS, or VoiceOver
   - Verify all content is announced correctly
   - Test form labels and ARIA attributes

3. **Color Contrast**
   - Use tools like WebAIM's contrast checker
   - Ensure minimum 4.5:1 contrast ratio for normal text
   - Ensure minimum 3:1 contrast ratio for large text

## 🌐 Deployment

### Vercel (Recommended)
1. Connect your repository to Vercel
2. Configure environment variables if needed
3. Deploy automatically on push to main branch

### Other Platforms
1. Build the project: `npm run build`
2. Deploy the `out` directory to your hosting platform
3. Configure server settings for Next.js

## 📱 Mobile Optimization

- Responsive design works on all screen sizes
- Touch-friendly interface elements
- Optimized images for mobile networks
- Fast loading times on mobile devices

## 🔒 Security Considerations

- Input validation on all forms
- XSS protection through React's built-in features
- Secure authentication (implement proper backend)
- HTTPS enforcement in production
- Content Security Policy headers

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test accessibility compliance
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🆘 Support

For support and questions:
- Check the FAQ section in the application
- Use the AI Chat Bot for instant help
- Contact the development team

## 🚧 Roadmap

### Upcoming Features
- Real-time location tracking
- Advanced trip planning
- Integration with navigation apps
- AR/VR enhancements
- Voice-guided tours
- Offline functionality
- Push notifications

---

**Built with ❤️ for accessible tourism in Jordan**