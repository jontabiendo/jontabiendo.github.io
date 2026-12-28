---
title: MUV Magazine
summary: A new website for a Buffalo community magazine, a real client project that replaces their Squarespace site with one built to their vision.
featured: true
order: 2
kind: Web app
status: Client review on staging
image: /images/muv-magazine-screenshot.png
imageAlt: MUV Magazine home page
tools: [JavaScript, React, Vite, Python, Django, Wagtail, PostgreSQL, Cloudflare]
links:
  - label: See it on staging
    href: https://muv-magazine-web.onrender.com
problem: MUV's Squarespace site was lackluster, with a lot of negative space and no concise design, and Squarespace wasn't always intuitive for them.
role: Developer for a real client, from their ideas to the finished site
result: The client has seen it on staging and loves it. It does everything they want, with a clean, clear interface, and they'll pay for hosting instead of a Squarespace subscription.
timeline: On staging now, launch next
---

MUV (Moving Underrepresented Voices) Magazine is a Buffalo, NY magazine that connects artists, builds community and spotlights the creatives shaping the city's culture. I'm building its website, where it will publish articles and photography, tell the magazine's story, and collect newsletter sign-ups and contact messages.

## The problem

MUV was on Squarespace, which isn't always the most intuitive. Their site was lackluster, with a lot of negative space and no concise design.

## What I built

I took their ideas and their vision and delivered exactly what they wanted, to their specifications. The redesign uses all the space and pulls things closer together so it makes more sense.

The front end is a React + Vite single-page app, and the back end is a Wagtail CMS on Django with PostgreSQL. I chose Wagtail because the people publishing aren't developers: its admin and block editor let them write articles and build photo sets without touching code. Uploaded photos are resized to WebP automatically, stored in Cloudflare R2 and served through Cloudflare's CDN. Every page works on phones and passes an automated accessibility check (axe-core) with no violations.

## The result

The client has seen it on the staging environment, and it isn't live yet. They love it. It looks a lot better, does everything they want and has a very clean, clear interface.

It will also save them money in the long run, since they'll pay hosting fees instead of the whole Squarespace subscription.

## What's next

- **Launch:** deploying the site and API to production at muv-magazine.com.
- **Email:** connecting an email provider for newsletter confirmations and admin password resets.
- **About page:** filling in the magazine directors' details.
