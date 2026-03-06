# 🎬 CineMax - Movie Ticket Booking & Theatre Management System

A full-featured **Angular 17** single-page application (SPA) for browsing movies, viewing showtimes, selecting seats, and managing bookings — built with Angular Material and a cinematic dark UI theme.

---

## 📋 Table of Contents

- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Setup & Installation](#setup--installation)
- [Running the App](#running-the-app)
- [Application Workflow](#application-workflow)
- [Architecture Overview](#architecture-overview)

---

## ✨ Features

- 🎭 **Movie Listing** — Browse all now-showing and coming-soon movies with rich filters
- 🔍 **Search & Filter** — Filter by genre, language, rating, and status
- 🎬 **Movie Details** — Full movie info with cast, director, duration, and ratings
- 📅 **Showtimes** — Grouped by theatre with format details and seat availability
- 💺 **Seat Selection** — Interactive seat map with Premium, Regular, and Recliner tiers
- 📝 **Reactive Forms** — Booking form with full validation (email, phone, name)
- 🎫 **Booking Confirmation** — Printable ticket with all booking details
- 📂 **My Bookings** — View and cancel past bookings
- 🎨 **Angular Material** — Dark cinematic theme throughout
- 📱 **Fully Responsive** — Works on mobile and desktop

---

## 🛠️ Tech Stack

| Technology | Version | Purpose |
|---|---|---|
| Angular | v17 | Core framework |
| TypeScript | ~5.2 | Type safety |
| Angular Material | v17 | UI components |
| RxJS | ~7.8 | Reactive programming |
| JSON Server | ^0.17 | Mock REST API |
| Angular CLI | v17 | Development tooling |

---

## 📁 Project Structure

```
src/
├── app/
│   ├── components/
│   │   ├── navbar/              # Navigation bar
│   │   ├── movie-list/          # Movie grid with filters
│   │   ├── movie-detail/        # Full movie details page
│   │   ├── showtime-list/       # Available showtimes grouped by theatre
│   │   ├── seat-selection/      # Interactive seat map + booking form
│   │   ├── booking-summary/     # Booking confirmation / ticket
│   │   └── my-bookings/         # Booking history management
│   ├── services/
│   │   ├── movie.service.ts     # Movie data & filtering
│   │   ├── theatre.service.ts   # Theatre & showtime data
│   │   ├── booking.service.ts   # Booking logic & seat management
│   │   └── auth.service.ts      # User authentication
│   ├── models/
│   │   └── models.ts            # TypeScript interfaces & types
│   ├── pipes/
│   │   └── custom-pipes.ts      # DurationPipe, FilterByGenrePipe, etc.
│   ├── directives/
│   │   └── custom-directives.ts # SoldOutDirective, PremiumDirective
│   ├── guards/
│   │   └── auth.guard.ts        # Route protection
│   ├── interceptors/
│   │   └── http-error.interceptor.ts # Global error handling
│   ├── app.component.ts
│   ├── app.routes.ts            # Application routing
│   └── app.config.ts
├── assets/
├── environments/
│   └── environment.ts
├── index.html
├── main.ts
└── styles.scss                  # Global dark theme styles
db.json                          # Mock database (JSON Server)
```

---

## ⚙️ Setup & Installation

### Prerequisites

Ensure you have the following installed:

```bash
node --version   # v18+ recommended
npm --version    # v9+ recommended
```

### 1. Install Angular CLI

```bash
npm install -g @angular/cli
```

### 2. Install Project Dependencies

```bash
cd movie-booking-app
npm install
```

---

## 🚀 Running the App

### Option A: With Mock API (Recommended)

Open **two terminal windows**:

**Terminal 1 — Start JSON Server (Mock Backend):**
```bash
npm run json-server
# Runs on http://localhost:3000
```

**Terminal 2 — Start Angular Dev Server:**
```bash
npm start
# Runs on http://localhost:4200
```

### Option B: Without JSON Server (Offline Mode)

```bash
npm start
```
> The app includes built-in static fallback data, so it works fully offline without JSON Server.

### Build for Production

```bash
npm run build
```

---

## 🎯 Application Workflow

```
Home → /movies          Browse all movies with filters
     → /movie/:id       View movie details, cast, ratings
     → /showtimes/:id   See showtimes grouped by theatre
     → /seats/:id       Select seats interactively
     → /booking-summary Confirm booking + view ticket
     → /my-bookings     View and cancel bookings
```

---

## 🏗️ Architecture Overview

### TypeScript Models

All entities are strongly typed in `src/app/models/models.ts`:
- `Movie` — id, title, genre[], language, duration, rating, cast[], director, status
- `Theatre` — id, name, location, facilities[], isPremium
- `Showtime` — id, movieId, theatreId, time, format, availableSeats
- `Seat` — id, row, number, status, type, price
- `Booking` — id, movieId, showtimeId, seats[], totalAmount, status

### Services (Dependency Injection)

| Service | Responsibility |
|---|---|
| `MovieService` | Fetch movies, filter by genre/language/rating |
| `TheatreService` | Fetch theatres and showtimes |
| `BookingService` | Seat selection state, create/cancel bookings |
| `AuthService` | User login state (BehaviorSubject) |

### Custom Pipes

| Pipe | Usage |
|---|---|
| `DurationPipe` | `169 → "2h 49m"` |
| `FilterByGenrePipe` | Filter movie list by genre |
| `FilterByLanguagePipe` | Filter movie list by language |
| `FilterByRatingPipe` | Filter movies above minimum rating |
| `AvailabilityPercentPipe` | Seat availability percentage |

### Custom Directives

| Directive | Purpose |
|---|---|
| `SoldOutDirective` | Dims and disables sold-out shows |
| `PremiumDirective` | Applies premium badge styling |
| `SeatHighlightDirective` | Highlights available seats on hover |

### Routing

| Path | Component | Guard |
|---|---|---|
| `/movies` | MovieListComponent | — |
| `/movie/:id` | MovieDetailComponent | — |
| `/showtimes/:id` | ShowtimeListComponent | — |
| `/seats/:id` | SeatSelectionComponent | — |
| `/booking-summary` | BookingSummaryComponent | — |
| `/my-bookings` | MyBookingsComponent | — |

---

## 🎨 UI Theme

The app uses a **cinematic dark theme**:
- **Background**: Deep navy (`#0a0a1a`, `#111128`)
- **Accent**: Vibrant red (`#e94560`)
- **Secondary**: Purple (`#c77dff`)
- **Success**: Green (`#4caf50`)
- Material prebuilt theme: `purple-green.css`

---

## 📱 Mock API Endpoints

When JSON Server is running on `http://localhost:3000`:

| Method | Endpoint | Description |
|---|---|---|
| GET | `/movies` | All movies |
| GET | `/movies/:id` | Single movie |
| GET | `/theatres` | All theatres |
| GET | `/showtimes?movieId=:id` | Showtimes for a movie |
| GET | `/bookings?userId=:id` | User's bookings |
| POST | `/bookings` | Create new booking |
| PATCH | `/bookings/:id` | Update booking status |

---

## 👨‍💻 Development Notes

- All components are **standalone** (Angular 17+ pattern)
- Uses **lazy loading** for all routes via `loadComponent`
- RxJS `BehaviorSubject` manages shared booking state
- HTTP Interceptor handles global error notifications
- Reactive Forms with custom validators for booking form
- `forkJoin` used in ShowtimeList for parallel API calls
- `takeUntil` pattern for proper Observable cleanup

---

*Built as a comprehensive Angular learning project demonstrating component-driven architecture, routing, services, DI, reactive forms, custom pipes & directives, Angular Material, and RxJS.*
