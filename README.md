# dashboard-react-redux

![Views](https://hits.sh/github.com/RasimAghayev/dashboard-react-redux.svg?label=views&color=61dafb)

A React/Redux dashboard application with modern UI components.

## Overview

This project provides a responsive dashboard application built with React 18, Redux Toolkit, and React Scripts. It includes authentication, data visualization, and admin panel features.

## Stack

- React 18.2+
- Redux Toolkit (implied by project name)
- React Scripts 5.0.1
- ESLint for linting
- Node.js 20+
- npm for package management

## Project Structure

```
dashboard-react-redux/
├── public/                 # Static assets
├── src/
│   ├── components/         # Reusable UI components
│   ├── pages/              # Page components
│   ├── store/              # Redux store and slices
│   ├── hooks/              # Custom React hooks
│   ├── utils/              # Utility functions
│   ├── App.js              # Main app component
│   └── index.js            # Entry point
├── package.json            # Node.js dependencies
├── .github/
│   ├── workflows/          # GitHub Actions CI/CD
│   ├── ISSUE_TEMPLATE/     # Issue templates
│   └── dependabot.yml      # Dependabot configuration
├── .gitlab-ci.yml          # GitLab CI configuration
└── README.md               # This file
```

## Getting Started

### Prerequisites

- Node.js 20+
- npm

### Installation

```bash
# Clone the repository
git clone https://github.com/RasimAghayev/dashboard-react-redux.git
cd dashboard-react-redux

# Install dependencies
npm install

# Start development server
npm start
```

### Available Scripts

| Command | Description |
|---------|-------------|
| `npm start` | Start development server |
| `npm run build` | Build for production |
| `npm test` | Run tests |
| `npm run lint` | Run ESLint |

### Running Tests

```bash
npm test
```

### Linting

```bash
npm run lint
```

## Features

- Responsive dashboard layout
- Redux state management
- Authentication flow
- Data visualization components
- Theme switching (light/dark)
- REST API integration

## Contributing

Please read [CONTRIBUTING.md](CONTRIBUTING.md) for details on our code of conduct and the process for submitting pull requests.

## License

This project is licensed under the MIT License - see [LICENSE](LICENSE) for details.

## Support

See [SUPPORT.md](SUPPORT.md) for support options and resources.

## Security

See [SECURITY.md](SECURITY.md) for our security policy and vulnerability reporting process.