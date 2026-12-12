import type { Project } from "../types";

export const PROJECTS: Project[] = [
  {
    id: "0",
    title: "DelivOps — Delivery Operations Platform",
    description:
      "A production-grade Delivery Operations & Fleet Management SaaS platform with intelligent dispatching, real-time GPS tracking, multi-tenant architecture, and comprehensive delivery management for restaurants and businesses managing their own courier fleets.",
    category: "DevOps",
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

## Tech Stack

- NestJS (30%) — Modular monolith with 25+ modules, REST API, WebSocket Gateway
- Next.js 14 (20%) — Manager dashboard with App Router, shadcn/ui, Tailwind CSS
- React Native + Expo (15%) — Courier app with background GPS tracking
- PostgreSQL + PostGIS (15%) — Primary database with geospatial extensions
- Redis (10%) — Cache layer, job queues (Bull), WebSocket pub-sub
- TypeScript (10%) — Type safety across the entire stack`,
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
    category: "AI",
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

## Tech Stack

- PHP (45%) — MVC architecture, backend logic
- JavaScript (25%) — Frontend interactivity, maps
- MySQL (15%) — Relational database
- Python (10%) — AI/ML reclamation module
- CSS (5%) — Styling & responsive design`,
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
    category: "Open Source",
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

## Tech Stack

- C (85%) — Core game engine & logic
- Assembly (10%) — Low-level optimizations
- Makefile (5%) — Build system`,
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
    category: "Automation",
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

## Tech Stack

- C (70%) — PIC microcontroller firmware
- Assembly (20%) — Low-level PIC routines
- HTML (10%) — Project demo page`,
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
    category: "Cloud",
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

## Tech Stack

- Next.js 16.1.6 (40%) — App Router, server components, API routes
- React 19.2.0 (30%) — UI components, client-side interactivity
- TypeScript 5.9.3 (15%) — Type safety across the application
- Tailwind CSS 4.1.17 (10%) — Styling and responsive design
- Google Sheets API (5%) — Real-time data synchronization`,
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
    category: "Open Source",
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

## Technology

- C (85%) — Kernel subsystems, drivers, memory management, UI
- Assembly (12%) — Boot entry, interrupts, context switching
- Make (3%) — Build automation and linker workflow

## Core Components

- boot/grub.cfg — GRUB and Multiboot2 configuration
- kernel/entry.S — Kernel entry point and stack setup
- kernel/pmm.c & paging.c — Physical memory and virtual address management
- kernel/heap.c — Dynamic kernel memory allocation
- kernel/process.c & scheduler.c — Process lifecycle and scheduling
- kernel/context_switch.S — CPU register save and restore
- ui.c & vga.c — Menu rendering and direct VGA memory access

## Build & Run

Built with GCC, GNU assembler, LD, Make, GRUB, and QEMU. The ISO can be generated with make all and launched with make run-gui.`,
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
    category: "DevOps",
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

## Architecture

- GitHub repository for source control
- Jenkins EC2 server as the primary CI/CD runner
- Docker and Docker Compose for application packaging
- GHCR for versioned container images
- AWS EC2 application server for production runtime
- Nginx as the only published HTTP entry point
- FastAPI with a single uvicorn worker and React frontend

## DevOps Technology

- Jenkins (30%) — Tests, image build, security scan, push, SSH deployment
- Docker & Compose (25%) — Containerisation and application stack
- AWS EC2 & Security Groups (20%) — Lab infrastructure and network isolation
- FastAPI & React (15%) — Application runtime and interface
- Nginx & Trivy (10%) — Reverse proxy and container vulnerability gate

## Deployment & Rollback

The deployment script records the current image tag, deploys the new commit, and polls /api/health through Nginx. A failed health check restores the previous image and marks the Jenkins build as failed.

## Deployment Evidence

### Jenkins Pipeline

A fully green Jenkins pipeline covering tests, Compose validation, image build, Trivy scanning, registry push, and AWS deployment.

![ShortlistAI Jenkins pipeline overview](/shortlistai-jenkins-pipeline.png)

### AWS Security Groups

The Jenkins instance allows SSH and the Jenkins UI only from the restricted administrative address.

![ShortlistAI Jenkins security group rules](/shortlistai-jenkins-sg.png)

The application server permits SSH from the Jenkins security group and administrator, while HTTP access is restricted to the administrator address.

![ShortlistAI application security group rules](/shortlistai-app-sg.png)

### Health Check and Automatic Rollback

A deliberately failed health check proves the rollback mechanism: Docker restores the previous commit-SHA image and the Jenkins build ends red.

![ShortlistAI automatic rollback log](/shortlistai-rollback.png)

### Application Behind Nginx

The React and FastAPI application is served through the Nginx reverse proxy on the AWS app server.

![ShortlistAI application running behind Nginx](/shortlistai-running.png)`,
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
