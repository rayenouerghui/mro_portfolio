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

- Live Map with full-screen Leaflet map, courier markers with status, real OSRM road routes
- Intelligent Dispatch with manual assignment, one-click recommendation, or fully automatic dispatch
- ETA Calculation per transport mode (car, moped, bicycle, walking) via OSRM with overdue alerts
- Courier Shifts with auto-close after inactivity and Telegram reminders
- Proof of Delivery with GPS verification + photo, anomaly flags, and manager-side viewer
- Customer Tracking with embeddable widget and hosted tracking page
- POS Integrations (Poster webhook + HMAC, iiko polling with backoff)
- Notifications via Telegram Bot and Firebase FCM
- Analytics with delivery stats, courier efficiency, and history with date filters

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

- Dynamic Content & User Authentication
- Games Library & Ownership system
- Real-time Delivery Tracking (MapLibre GL + Leaflet)
- Events & Reservations management
- Blog, Ratings & Reclamations module
- Admin Dashboard (Backoffice)
- AI module for automated reclamation analysis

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

- Animated Player Sprites & Movement Physics
- Multiple Level Backgrounds with Loading Animations
- Collectibles & Collision Detection System
- Score Saving & Integrated Minigames
- Menu System with Audio/Music Controls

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

An embedded security system for electric scooters using a PIC microcontroller, with complete hardware/software integration simulated in Proteus 8.

## Key Features

- Helmet Detection System (sensor-based)
- Speed Monitoring & Automatic Control
- Anti-Theft Alarm System
- LCD Display Interface for real-time feedback
- Real-time Safety Alerts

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

- Real-time Lead Tracking with Google Sheets integration
- University-Specific Rankings with per-university lead counting
- Attraction Management with automatic cleanup after one week
- Member Performance with real-time leaderboards (30-second polling)
- Cross-Device Sync with data persisted in Google Sheets
- Source Label Filtering to exclude non-person entries
- Admin Dashboard with KPI cards, recent leads table, and analytics charts
- Member Dashboard with attraction tabs, goal progress, and sales information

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

- Multiboot2-compatible 64-bit kernel
- VGA text-mode interface with custom menu and ASCII logo
- PIT timer, keyboard IRQ, PIC, and CPU exception handling
- Physical memory manager, 4-level paging, and dynamic heap allocator
- Process control blocks and round-robin task scheduling
- Assembly context switching and hardware interrupt routing
- System uptime, memory statistics, and interactive Snake demo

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
];
