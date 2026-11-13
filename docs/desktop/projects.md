---
sidebar_position: 5
title: Projects
description: Start a new app in Laravel, Next.js, Astro, Django and more from LaraKube Desktop.
---
# Projects

A project is an app on your computer that is set up for LaraKube.

![The New project page](/img/desktop/create-project.webp)

## Start a new project

1. Open **Projects → New project**.
2. Pick a framework on the left. Filter by CMS, Full Stack, Frontend or Docs, or search.
3. Fill in the card on the right. The questions come from the LaraKube CLI and differ per framework (the app name and your email for the site's SSL certificate, then choices such as database, template or content storage), with the rarer ones under **Advanced options**. Then choose the folder to create it in.

The list of frameworks and their questions is read from `larakube new:frameworks`, so updating the CLI from Setup is how new frameworks and options appear here.
4. For Laravel, choose the frontend stack and the database.
5. Press **Create project**.

The app is created inside a container, so you do not need PHP or Node on your computer. The first one takes a few minutes while the container images download.

## Add an existing app

Open a folder you already have and Desktop sets it up for LaraKube.

## Deploy to your server

Desktop deploys a project in two ways:

- **Manual Deploy** builds the app on your computer and ships it straight to your server. No CI needed. It is the same as the CLI's [manual deploy](/docs/deployment/manual-deploy).
- **CI/CD Deploy** deploys on every push, using the GitHub Actions workflow every project comes with. See [CI/CD with GitHub Actions](/docs/deployment/github-actions).
