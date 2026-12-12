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

DelivOps is a production-grade Delivery Operations & Fleet Management SaaS platform built with modern DevOps practices. It provides intelligent dispatching, real-time GPS tracking, multi-tenant architecture, and comprehensive delivery management for restaurants and businesses managing their own courier fleets.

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

A comprehensive modern PHP application organized with an MVC-style architecture and modular features, covering multiple domains in a single platform.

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

A desktop 2D platformer game built in C with SDL 1.2, using classic game architecture with a full game loop, sprite animation system, and level management.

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

An embedded safety control system for electric scooters featuring automatic obstacle detection, emergency braking, and smart charging management. Built for the PIC16F877A microcontroller.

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

A comprehensive Next.js 16 dashboard application for AIESEC, providing two distinct interfaces: an Admin Dashboard for managing leads, opportunities, and analytics, and a Member Dashboard for accessing resources, sales information, and real-time attraction progress.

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

WatchOS is a custom bare-metal operating system for the x86_64 architecture. It boots through GRUB in 64-bit mode and does not rely on an existing operating system or standard C library.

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

ShortlistAI is an AI-assisted resume screening web application built with FastAPI and React. The repository focuses on the complete delivery system around the application: containerisation, Jenkins automation, vulnerability scanning, AWS deployment, and rollback.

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
