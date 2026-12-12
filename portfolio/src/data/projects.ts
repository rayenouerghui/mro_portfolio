import type { Project } from "../types";

const PROJECTS_SOURCE: Project[] = [
  {
    id: "0",
    title: "DelivOps — Delivery Operations Platform",
    description:
      "A production-grade Delivery Operations & Fleet Management SaaS platform with intelligent dispatching, real-time GPS tracking, multi-tenant architecture, and comprehensive delivery management for restaurants and businesses managing their own courier fleets.",
    category: "Delivery Platform",
    thumbnailUrl: "/delivops-preview.png",
    repoUrl: "https://github.com/rayenouerghui/DelivOps",
    detailedContent: `## Overview

DelivOps solves the operational problem of coordinating restaurant deliveries across multiple stores, couriers, vehicles, and live customer expectations. It is a production-oriented SaaS platform that replaces disconnected phone calls and spreadsheets with intelligent dispatching, real-time GPS tracking, ETA monitoring, proof of delivery, and centralized fleet management. Its multi-tenant architecture enables different businesses to operate securely in one scalable system while PostgreSQL/PostGIS, Redis, Bull queues, WebSockets, and an observability stack support reliable day-to-day operations.

## Interface Preview

### Owner Dashboard

The owner dashboard presents courier activity, live fleet position, operational analytics, and delivery management.

![DelivOps couriers view](/delivops-couriers.png)

![DelivOps live map](/delivops-map.png)

![DelivOps analytics](/delivops-analytics.png)

![DelivOps order management](/delivops-orders.png)

### Courier App

The mobile workflow covers login, active deliveries, navigation, proof of delivery, and courier performance.

![DelivOps courier login](/delivops-courier-login.png)

![DelivOps active delivery](/delivops-courier-active.png)

![DelivOps navigation](/delivops-courier-navigation.png)

![DelivOps courier statistics](/delivops-courier-stats.png)

### Delivery Proof

The platform keeps a visual audit trail for completed orders and proof verification.

![DelivOps delivery proof](/delivops-history-proof.png)

## Key Features

- Live map with full-screen Leaflet map, courier markers with status, real OSRM road routes
- Intelligent dispatch with manual assignment, one-click recommendation, or fully automatic dispatch
- ETA calculation per transport mode (car, moped, bicycle, walking) via OSRM with overdue alerts
- Courier shifts with auto-close after inactivity and Telegram reminders
- Proof of delivery with GPS verification + photo, anomaly flags, and manager-side viewer
- Customer tracking with embeddable widget and hosted tracking page
- POS integrations (Poster webhook + HMAC, iiko polling with backoff)
- Notifications via Telegram Bot and Firebase FCM
- Analytics with delivery stats, courier efficiency, and history with date filters

## Architecture

- Modular monolith with NestJS (25+ modules)
- Multi-tenant by design with establishment_id on every table
- Event-driven async processing with Bull queues
- PostgreSQL 15 + PostGIS for geospatial queries
- Redis 7 for cache, job queues, and WebSocket pub-sub
- Prometheus metrics with Grafana Cloud integration
- 555+ automated tests with priority-zero merge blockers

## Engineering Highlights

- **25-module modular monolith** designed with strict service boundaries
- **555 automated tests** protect critical delivery, tenant, dispatch, and geo-proof behavior
- **Priority-zero test suites** act as merge blockers for release-critical failures
- **Multi-tenant isolation** is enforced at every database table and API guard
- **Real-time operations** combine Leaflet maps, OSRM routing, GPS verification, and WebSockets
- **300-meter geo-proof verification** reduces fraudulent or inaccurate delivery evidence
- **Docker, GitHub Actions, Prometheus, and Grafana Cloud** support reproducible delivery operations`,
    technologies: "NestJS,Next.js,React Native,PostgreSQL,PostGIS,Redis,TypeScript,Prisma,OSRM,Leaflet",
    languages: [
      { name: "NestJS", percentage: 30, color: "#E0234E", icon: "nestjs" },
      { name: "Next.js", percentage: 20, color: "#000000", icon: "nextjs" },
      { name: "React Native", percentage: 15, color: "#61DAFB", icon: "react" },
      { name: "PostgreSQL", percentage: 15, color: "#336791", icon: "postgresql" },
      { name: "Redis", percentage: 10, color: "#DC382D", icon: "redis" },
      { name: "TypeScript", percentage: 10, color: "#3178C6", icon: "typescript" },
    ],
    createdAt: "2025-12-01",
    highlighted: true,
  },
  {
    id: "1",
    title: "NextGen Web Platform",
    description:
      "A full-stack PHP MVC application covering gaming, deliveries, events, blog, and reclamations. Two UI domains: Frontoffice (users) and Backoffice (admin). Real-time delivery tracking with MapLibre GL and an AI module for reclamation analysis.",
    category: "E-commerce Platform",
    thumbnailUrl: "/nextgen-preview.png",
    liveDemoUrl:
      "https://nextgenweb.infinityfreeapp.com/view/frontoffice/index.php",
    repoUrl: "https://github.com/rayenouerghui/Projet_nextgen",
    detailedContent: `## Overview

NextGen Web Platform is a unified solution for fragmented gaming and delivery operations. Instead of managing games, users, orders, events, publications, complaints, and fleet activity in separate tools, it provides front-office and back-office experiences in one modular PHP system. The platform improves usability with real-time MapLibre tracking and uses Python-based reclamation analysis to help administrators identify and handle customer issues more effectively.

## Interface Preview

### Homepage and Catalogue

The front office provides product discovery and a complete gaming catalogue experience.

![NextGen homepage](/nextgen-home.png)

![NextGen game catalogue](/nextgen-catalogue.png)

### Delivery Tracking

Customers can follow delivery progress through real-time map updates and status information.

![NextGen delivery tracking](/nextgen-delivery.png)

### Admin Dashboard

The back office provides CRUD management for users, games, categories, deliveries, and platform records.

![NextGen admin dashboard](/nextgen-admin.png)

### Docker Deployment

The repository includes a containerized runtime with application and database services.

![NextGen Docker containers](/nextgen-docker.png)

![NextGen database management](/nextgen-database.png)

## Key Features

- E-commerce with game catalogue, categories, and purchase system
- User system with authentication, profiles, and game library
- Real-time delivery tracking with map integration
- Admin panel with full CRUD for users, games, categories, deliveries
- Modern UI with responsive gaming-themed design
- Dockerized with one-command deployment via Docker Compose
- CI/CD with automated testing and builds via GitHub Actions

## Engineering Highlights

- **One modular platform** unifies e-commerce, users, games, deliveries, events, and customer complaints
- **Separate front-office and back-office experiences** support both customers and administrators
- **Real-time MapLibre tracking** gives users operational visibility instead of static status updates
- **Docker Compose and GitHub Actions** provide a reproducible build and deployment workflow
- **AI-assisted reclamation analysis** improves complaint triage
- **Clear MVC boundaries** keep controllers, models, views, APIs, and database access organized`,
    technologies: "PHP,JavaScript,MySQL,Python,CSS,MapLibre GL,MVC",
    languages: [
      { name: "PHP", percentage: 45, color: "#777BB4", icon: "php" },
      { name: "JavaScript", percentage: 25, color: "#F7DF1E", icon: "javascript" },
      { name: "MySQL", percentage: 15, color: "#4479A1", icon: "mysql" },
      { name: "Python", percentage: 10, color: "#3776AB", icon: "python" },
      { name: "CSS", percentage: 5, color: "#1572B6", icon: "css3" },
    ],
    createdAt: "2024-06-01",
  },
  {
    id: "2",
    title: "Wizards of War — 2D Platformer",
    description:
      "A desktop 2D platformer game written in C using SDL 1.2. Features animated sprites, multiple levels, collectibles, collision detection, minigames, score saving, and full audio controls.",
    category: "2D Game",
    thumbnailUrl: "/game-sdl.png",
    liveDemoUrl:
      "https://drive.google.com/file/d/1MIwTbxxGLvfyqpgrifOJV8s3TzfB3AhF/view?usp=sharing",
    repoUrl: "https://github.com/rayenouerghui/Wizards-of-War",
    detailedContent: `## Overview

Wizards of War demonstrates how a complete interactive product can be built close to the hardware using C and SDL 1.2. It solves the learning gap between isolated programming exercises and a real application by combining a game loop, sprite animation, level loading, collision detection, scoring, saved progress, audio controls, menus, and minigames in one packaged desktop experience.

## Interface Preview

### Main Menu

The README menu screenshot shows the animated desktop entry point and game options.

![Wizards of War main menu](/wizards-menu.png)

### Gameplay

Gameplay demonstrates movement, level rendering, enemies, collectibles, health, scoring, and platform interaction.

![Wizards of War gameplay](/wizards-gameplay.png)

### Cloud Deployment Architecture

The repository also documents a cloud-oriented deployment design for the project.

![Wizards of War architecture](/wizards-architecture.png)

## Key Features

- Menu and options system with audio/music controls and background preview
- Player selection screen with animated sprites (idle/walk/left/right)
- Multiple level backgrounds with loading animation and finish sequence
- Collectibles/entities with collision detection
- Score saving to scores.txt and integrated minigames (enigma/tictactoe)
- Dockerfile provided to build and run in contained environment

## Engineering Highlights

- **Complete C game loop** covers menus, gameplay, scoring, and state transitions
- **Animated sprites and collision rules** implement movement and platform interactions
- **Level, enemy, entity, and background systems** create multiple playable environments
- **Persistent score handling** retains results outside the runtime session
- **SDL 1.2 graphics, input, audio, and fonts** demonstrate low-level application integration
- **Docker and Make targets** improve reproducibility across development environments`,
    technologies: "C,SDL 1.2,Assembly,Makefile",
    languages: [
      { name: "C", percentage: 85, color: "#A8B9CC", icon: "c" },
      { name: "Assembly", percentage: 10, color: "#6E4C13", icon: "embeddedc" },
      { name: "Makefile", percentage: 5, color: "#427819", icon: "linux" },
    ],
    createdAt: "2024-04-01",
  },
  {
    id: "3",
    title: "Trotinette Security — Embedded System",
    description:
      "An embedded security system for electric scooters using a PIC microcontroller. Features helmet detection, speed monitoring, anti-theft alarm, and real-time safety controls. Fully simulated in Proteus.",
    category: "Embedded System",
    thumbnailUrl: "/trotinette-security.png",
    liveDemoUrl: "https://rayenouerghui.github.io/securite-trotinnete/",
    repoUrl: "https://github.com/rayenouerghui/securite-trotinnete",
    detailedContent: `## Overview

This project addresses the real safety and theft risks associated with electric scooters. The PIC16F877A-based system combines obstacle detection, helmet monitoring, emergency braking, speed-aware motor control, and security states to reduce dangerous operation and protect the vehicle. Proteus simulation makes the complete embedded behavior observable before physical deployment.

## Interface Preview

### Interactive Demo

The repository web demo shows the 3D scooter interface and safety controls visually.

![Trotinette 3D safety demo](/trotinette-screenshot.png)

### Hardware Implementation

The hardware setup captures the PIC microcontroller, LCD, sensors, motor control, LEDs, and wiring configuration.

![Trotinette hardware setup](/trotinette-hardware.png)

## Key Features

- Automatic emergency braking when obstacles are detected (distance < 30cm)
- PWM-based motor control with smooth acceleration/deceleration
- Smart charging system with timer and status indicators
- LCD display (16x2) for real-time system feedback
- Security mode to enable/disable safety features
- Interactive 3D web demo for portfolio presentation

## Engineering Highlights

- **Emergency braking** activates when obstacle distance falls below 30 centimeters
- **10-bit ADC inputs** monitor throttle position and obstacle distance continuously
- **5 kHz PWM motor control** supports smooth, configurable speed adjustment
- **Interrupt-based controls** manage security, charging, and history functions
- **16×2 LCD and LED feedback** provide clear real-time system status
- **Proteus simulation** validates firmware behavior before hardware deployment`,
    technologies: "C,Assembly,PIC Microcontroller,Proteus,HTML",
    languages: [
      { name: "C", percentage: 70, color: "#A8B9CC", icon: "c" },
      { name: "Assembly", percentage: 20, color: "#6E4C13", icon: "embeddedc" },
      { name: "HTML", percentage: 10, color: "#E34F26", icon: "html5" },
    ],
    createdAt: "2024-02-01",
  },
  {
    id: "4",
    title: "AIESEC Marketing Dashboard",
    description:
      "A custom-built AIESEC dashboard application with Admin and Member dashboards for managing leads, opportunities, attractions, and analytics. Features real-time Google Sheets integration, university-specific rankings, attraction management, and member performance tracking.",
    category: "Analytics Dashboard",
    thumbnailUrl: "/dashboard-marketing-preview.png",
    liveDemoUrl: "https://dashboard-of-marketing-7fnz.vercel.app/",
    repoUrl: "https://github.com/rayenouerghui/Dashboard-of-Marketing",
    detailedContent: `## Overview

The AIESEC Marketing Dashboard is a centralized reporting solution for decentralized attraction and recruitment activities. It replaces manual spreadsheet review with real-time visibility into leads, applications, approvals, realizations, university performance, member activity, and digital versus in-person attraction. Separate administrator and member experiences provide the right data and actions to each role while server-side integrations keep analytics synchronized with Google Sheets.

## Interface Preview

### Welcome Experience

The public entry point introduces the AIESEC ecosystem before routing members and administrators to their respective dashboards.

![AIESEC dashboard welcome interface](/dashboard-welcome.png)

### Administrator Dashboard

Administrators can review conversion analytics, attraction performance, university rankings, leads, and system resources in a decision-focused workspace.

![AIESEC administrator dashboard](/dashboard-admin.png)

### Member Dashboard

Members receive their personal attraction progress, opportunity resources, and performance information in a clear operational view.

![AIESEC member dashboard](/dashboard-member.png)

## Key Features

- Tracks digital and in-person attraction separately
- Groups performance by member, university, programme, referral source, and time period
- Calculates signup, application, approval, and realization measures
- Server-side GraphQL clients retrieve lead, application, and opportunity information
- Server-side Google Sheets access loads physical and digital lead data
- Admin uploads accept PDF and image formats up to 10 MB
- Zod validates API request payloads with user-provided text sanitization
- Public member opportunity submissions use per-IP rate limiting and honeypot field

## Engineering Highlights

- **Separate member and administrator experiences** support different operational roles
- **Server-side integration** normalizes Google Sheets and EXPA data
- **Digital and in-person attraction** are tracked independently for accurate funnel reporting
- **University, member, referral, and time rankings** turn raw data into actionable views
- **Zod validation and route-level controls** protect submission and upload workflows
- **Supabase, Google Sheets, and local fallbacks** provide resilient data handling`,
    technologies: "Next.js,React,TypeScript,Tailwind CSS,Google Sheets API,ApexCharts,FullCalendar",
    languages: [
      { name: "Next.js", percentage: 40, color: "#000000", icon: "nextjs" },
      { name: "React", percentage: 30, color: "#61DAFB", icon: "react" },
      { name: "TypeScript", percentage: 15, color: "#3178C6", icon: "typescript" },
      { name: "Tailwind CSS", percentage: 10, color: "#06B6D4", icon: "tailwindcss" },
      { name: "Google Sheets API", percentage: 5, color: "#0F9D58", icon: "google" },
    ],
    createdAt: "2025-11-01",
  },
  {
    id: "5",
    title: "WatchOS — Bare-Metal Operating System",
    description:
      "An independent 64-bit x86 operating system written from scratch. It includes GRUB boot support, interrupt handling, memory management, scheduling, a VGA interface, drivers, and an interactive Snake demo.",
    category: "Operating System",
    thumbnailUrl: "/watchos-preview.png",
    liveDemoUrl: "https://github.com/rayenouerghui/WatchOS-Bare-Metal",
    repoUrl: "https://github.com/rayenouerghui/WatchOS-Bare-Metal.git",
    detailedContent: `## Overview

WatchOS solves the need to understand operating-system behavior at the lowest practical level by implementing an independent 64-bit x86 system from scratch. It runs without a host operating system or standard C library and demonstrates how boot protocols, interrupts, memory management, scheduling, drivers, user interfaces, and applications work together in a functioning platform.

## Interface Preview

### System Boot and Home Interface

The VGA menu exposes the operating-system state with a custom interface instead of a terminal-only development environment.

![WatchOS home interface](/watchos-home.png)

### Interactive Snake Demo

Snake demonstrates the scheduler, timer, keyboard input, VGA graphics, game loop, and process behavior in a visible end-user application.

![WatchOS Snake demo](/watchos-snake-detail.png)

### System Information

The interface presents memory and system information directly from kernel-managed data.

![WatchOS system information](/watchos-system-info.png)

### System Time

The system time screen reads uptime and timer state directly from kernel components.

![WatchOS system time](/watchos-system-time.png)

### Architecture

The first phase describes boot and system structure; the second phase documents kernel subsystems and component relationships.

![WatchOS architecture phase 1](/watchos-architecture-1.jpg)

![WatchOS architecture phase 2](/watchos-architecture-2.jpg)

## Key Features

- Multiboot2-compatible x86_64 kernel
- VGA text-mode interface with custom menu and ASCII logo
- PIT timer and programmable interrupt controller support
- Keyboard input through hardware IRQs
- CPU exception and interrupt handling
- Physical memory manager and 4-level paging
- Dynamic heap allocator with block coalescing
- Process control blocks and round-robin scheduling
- Context switching in assembly
- System uptime and memory statistics
- Interactive Snake demo

## Engineering Highlights

- **Direct x86_64 execution** runs in 64-bit mode through GRUB and Multiboot2
- **Physical memory and 4-level paging** provide virtual-memory management
- **Interrupt routing, exceptions, PIT timing, and keyboard drivers** cover hardware interaction
- **Round-robin scheduling and context switching** demonstrate process management
- **Dynamic heap allocation** includes block coalescing and memory tracking
- **VGA UI and interactive Snake** prove end-to-end kernel and application integration`,
    technologies: "C,x86_64 Assembly,GRUB,QEMU,GCC,Make",
    languages: [
      { name: "C", percentage: 85, color: "#A8B9CC", icon: "c" },
      { name: "Assembly", percentage: 12, color: "#6E4C13", icon: "embeddedc" },
      { name: "Make", percentage: 3, color: "#427819", icon: "linux" },
    ],
    createdAt: "2025-10-01",
  },
  {
    id: "6",
    title: "ShortlistAI — DevOps CI/CD Platform",
    description:
      "An AI-assisted resume screening application transformed into a containerised AWS DevOps deployment platform with Jenkins CI/CD, GHCR image delivery, Trivy vulnerability scanning, health checks, and automatic rollback.",
    category: "CI/CD Platform",
    thumbnailUrl: "/shortlistai-preview.png",
    repoUrl: "https://github.com/rayenouerghui/ShortlistAI.git",
    detailedContent: `## Overview

ShortlistAI addresses the time-consuming and inconsistent first stage of candidate screening. It allows recruiters to define a role, submit CVs, and receive ranked candidates through an AI-assisted interface built with FastAPI and React. Beyond the application, the project demonstrates a production-minded delivery solution with reproducible containers, Jenkins automation, vulnerability gates, AWS deployment, health verification, and automatic rollback.

## Interface Preview

### Role Definition

Recruiters define the target role, responsibilities, and candidate requirements before starting an analysis.

![ShortlistAI role definition interface](/shortlistai-role.png)

### CV Processing

The application processes uploaded CVs and prepares the candidate information for AI-assisted evaluation.

![ShortlistAI CV processing interface](/shortlistai-processing.png)

### Ranked Candidates

Candidate results are presented in a ranked view to support faster and more consistent screening decisions.

![ShortlistAI ranked candidates interface](/shortlistai-ranked.png)

## Key Features

- FastAPI backend and React/Vite frontend
- Hardened Docker image and Docker Compose application stack
- Nginx reverse proxy with basic authentication
- Jenkins CI/CD pipeline triggered through repository polling
- Automated tests and Docker Compose validation
- Trivy vulnerability report and fixable CRITICAL vulnerability gate
- Commit-SHA image tags published to GitHub Container Registry
- SSH deployment to an AWS EC2 application server
- Health-checked deployment through /api/health
- Automatic rollback to the previous verified image tag
- AWS security groups restricted to an administrative address

## Engineering Highlights

- **Eight-stage Jenkins pipeline** covers testing, validation, scanning, push, and deployment
- **Commit-SHA Docker tags** make every release traceable in GitHub Container Registry
- **Trivy CRITICAL gates** prevent known fixable vulnerabilities from reaching release images
- **Health-based deployment** requires a live /api/health response through Nginx
- **Automatic rollback** restores the previous verified image after failed health checks
- **AWS security groups** restrict Jenkins and application access to approved sources
- **Dedicated SSH credentials and key-only access** reduce exposure during releases`,
    technologies: "Jenkins,Docker,Docker Compose,AWS EC2,Nginx,FastAPI,React,Vite,Trivy,GHCR",
    languages: [
      { name: "Jenkins", percentage: 30, color: "#D33833", icon: "jenkins" },
      { name: "Docker", percentage: 25, color: "#2496ED", icon: "docker" },
      { name: "AWS", percentage: 20, color: "#FF9900", icon: "amazonwebservices" },
      { name: "FastAPI", percentage: 15, color: "#009688", icon: "fastapi" },
      { name: "React", percentage: 10, color: "#61DAFB", icon: "react" },
    ],
    createdAt: "2026-12-12",
    highlighted: true,
  },
];

const PROJECT_ORDER = ["6", "0", "4", "5", "1", "2", "3"];

export const PROJECTS: Project[] = PROJECT_ORDER
  .map((id) => PROJECTS_SOURCE.find((project) => project.id === id))
  .filter((project): project is Project => Boolean(project));
