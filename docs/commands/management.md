---
sidebar_position: 2
title: Management Tools
description: Discover the LaraKube CLI management tools for adding features and self-healing infrastructure.
---
# Management Tools

Evolve your infrastructure and manage your services with these specialized operational commands.

:::info Transparency-by-Default
Just like the [Deployment Operations](./operations), the `add` command will always show you an **Architectural Preview** of the manifests and packages about to be added to your project before asking for confirmation.
:::

:::tip Nesting protection
If you run `new` or `init` inside an existing LaraKube project, the CLI stops and warns you about **accidental nesting** before going on.
:::

## `new {name}`
The "Scaffolding" tool. Creates a brand-new Laravel application with a custom Kubernetes architecture baked in from day one.
- **Wizard or Flags**: Run interactively or skip prompts with flags like `--react`, `--mysql`, `--horizon`, `--frankenphp`, `--reverb`, `--phpunit`.
- **Laravel installer passthrough**: Flags that `laravel new` supports pass straight through, such as `--react`, `--vue`, `--livewire`, `--svelte`, `--pest`, `--phpunit`, `--git` and `--dark`.
- **Lifecycle Battle Test**: `larakube new lifecycle-test --fast --react --phpunit` is the canonical sequence used in CI for validating LaraKube CLI itself end-to-end.

---

# Multi-Platform Application Scaffolding

LaraKube CLI provides dedicated scaffolding commands for non-Laravel web platforms. Each one has its own page under [Frameworks](../frameworks/), with its current status — some scaffold the app but can't deploy it yet.

| Command | Platform / Framework | Runtime Base Image | Database & Migration Strategy |
|---|---|---|---|
| [`larakube new {name}`](../frameworks/laravel) | **Laravel 13** | `serversideup/php` (FrankenPHP by default, PHP 8.5) | MySQL / Postgres / MariaDB + `artisan migrate` |
| [`larakube statamic:new {name}`](../frameworks/statamic) | **Statamic CMS** | `serversideup/php` (PHP 8.5 with `--fast`) | MySQL / Postgres / MariaDB + `artisan migrate` |
| [`larakube wordpress:new {name}`](../frameworks/wordpress) | **WordPress (Bedrock)** | `serversideup/php:8.4-fpm-nginx` | MySQL / MariaDB + `wp db update` + mandatory S3 offload |
| [`larakube nextjs:new {name}`](../frameworks/nextjs) | **Next.js** | `node:24-alpine` (standalone mode) | MySQL / Postgres / MariaDB + Prisma + Redis ISR cache handler |
| [`larakube django:new {name}`](../frameworks/django) | **Django** | `python:3.12-slim` | PostgreSQL / MySQL / MariaDB + Gunicorn/Uvicorn + `python manage.py migrate` |
| [`larakube fastapi:new {name}`](../frameworks/fastapi) | **FastAPI** | `python:3.12-slim` | PostgreSQL / MySQL / MariaDB + Uvicorn + Alembic (`alembic upgrade head`) |
| [`larakube springboot:new {name}`](../frameworks/springboot) | **Spring Boot 3.4** | `eclipse-temurin:21-jre-alpine` | PostgreSQL / MySQL / MariaDB + Spring Data JPA + Flyway migrations |
| [`larakube dotnet:new {name}`](../frameworks/dotnet) | **ASP.NET Core 9.0** | `mcr.microsoft.com/dotnet/aspnet:9.0-alpine` | PostgreSQL / MySQL / MariaDB + Entity Framework Core (`dotnet ef database update`) |
| [`larakube new {name} --go`](../frameworks/laravel-go) | **Laravel Go** | LaraKube Go runtime | PostgreSQL / MySQL / SQLite + `./app migrate --force` |
| [`larakube new {name} --rust`](../frameworks/laravel-rust) | **Laravel Rust** | LaraKube Rust runtime | PostgreSQL / MySQL / SQLite + `./app migrate --force` |
| [`larakube nestjs:new {name}`](../frameworks/nestjs) | **NestJS** | `node:22-alpine` | PostgreSQL / MySQL / MariaDB + Prisma + `@nestjs/terminus` |
| [`larakube adonisjs:new {name}`](../frameworks/adonisjs) | **AdonisJS v6** | `node:22-alpine` | PostgreSQL / MySQL / MariaDB + Lucid ORM (`node ace migration:run`) |

### Key Scaffolding Flags
- **`--fast`**: Bypasses interactive prompts and applies each framework's recommended choices. For Laravel that's FrankenPHP, PHP 8.5, Alpine, npm, MySQL (PostgreSQL for Laravel Go and Rust), the database cache, single-node and a GitHub Actions pipeline.
- **Probes**: Auto-configures Kubernetes Liveness, Readiness, and Startup probes tailored to each framework's health endpoint (`/healthz`, `/actuator/health`, `/up`, `/wp/wp-includes/version.php`).

## `kustomize {environment?}`
The "Manifest Preview." Renders and prints the final, merged Kubernetes manifests for a given environment — exactly what would be `kubectl apply`'d by `up` / `heal` / `cloud:deploy`.
- **Use Cases**: Debugging overlay merges, reviewing what production will receive before `cloud:deploy`, copy-pasting into a third-party Kustomize/Argo CD pipeline.
- **Default**: Targets the `local` environment if no argument is provided.

## `k9s`
The "Terminal Dashboard." Launches the [K9s](https://k9scli.io/) terminal UI pre-scoped to your project's namespace — instant pod-level visibility.
- **Requires**: K9s installed locally (`brew install k9s` on macOS).

## `add {items}`
The "Evolution" tool. Use `add` to plug in new features (like Reverb), database engines (like MariaDB), architectural blueprints (like Statamic), or object storage (like SeaweedFS) to your project anytime.

- **Conflict Detection:** LaraKube CLI automatically detects if you are adding a component that conflicts with your primary setup (e.g., adding Postgres while MySQL is active).
- **Intelligent Swapping:** If a conflict is found, it will ask if you'd like to **swap** the primary connection or add the new service as an additional instance.
- **Data Migration Mode:** Offers to comment out new `.env` variables so you can migrate your data before finalizing the switch.
- **Dependency Resolution:** Automatically adds required services (e.g., adding Horizon will automatically suggest adding Redis).

## `about {environment}`
The "Health Check" tool. Display a unified architectural and health overview of the project.
- **Visual Feedback**: Shows 🟢 **Ready** for healthy services and 🔴 **Not Ready** for issues.
- **Default**: Targets the `local` environment if no argument is provided.

## `heal`
The "Self-Healing" tool. Regenerates your entire Kubernetes manifest and patch structure from your project's architectural DNA (`.larakube.json`).
- **Stability**: Use this to apply the latest LaraKube CLI architectural standards to an existing project.
- **Cluster Resilience**: LaraKube CLI automatically backs up your blueprint to your cluster. If your local `.larakube.json` is missing or corrupted, `heal` will restore it directly from the cluster.
- **Hand-Edit Safety**: Edit the blueprint, not the manifest! If you hand-edit a generated manifest in `.infrastructure/k8s`, `heal` will detect the divergence, warn you, and preserve your changes. To permanently lock a file from regeneration, run `larakube lock <file>`, which adds it to `lockedFiles` in your blueprint.

## `resources {environment}` {#resources}
The "Limits Manager." Interactively configures Kubernetes CPU and memory requests and limits for your application pods.
- **Guided Configuration**: Prompts you for k8s-valid quantities (e.g., `100m`, `512Mi`) and saves them to your `.larakube.json` blueprint.
- **Per-Component Overrides**: Set a baseline for `default` (all app pods), or specify precise overrides for roles like `horizon` and `ssr`.
- **Drift Protection**: Redundant overrides that match the inherited defaults are automatically pruned to keep your blueprint clean.

**Defaults** (applies to every app pod — web, horizon, reverb, queues):

| | CPU | Memory |
|---|---|---|
| Request (scheduling guarantee) | `50m` | `128Mi` |
| Limit (hard ceiling) | `1` (1 core) | `1Gi` |

Requests are scheduling minimums — a pod can burst well above 50m CPU as long as the node has spare capacity. On a $12 / 2 GB node running two environments, the 50m default lets six app pods co-exist alongside the Commons. Raise the limit when a single pod is genuinely CPU or memory heavy.

:::note Commons services
`larakube resources` tunes your **app pods** only. To adjust memory limits or storage for Plex Commons services (MariaDB, Redis, SeaweedFS, etc.), use [`larakube plex:resources`](../deployment/plex-resources).
:::

## `init`
The "Adoption" tool. Initializes LaraKube CLI for an existing Laravel project.
- **Existing Projects**: Scans your current `.env` and `composer.json` to suggest a matching LaraKube CLI architecture.
- **Scaffolding**: Generates `.infrastructure/` and `Dockerfile.php`, and offers to install Laravel features such as Horizon and Reverb.

## `feature:add` and `feature:remove`
Adds or swaps a database, storage engine, search engine, feature or blueprint. Pick a different engine in the same category and it replaces the old one in one pass, with a preview and a data-migration warning first.

```bash
# Swap to PostgreSQL and SeaweedFS without the wizard
larakube feature:add postgres seaweedfs

# Preview the changes first
larakube feature:add postgres seaweedfs --dry-run
```

## `uninstall`
Removes LaraKube from a project: it deletes the project's namespaces in every environment and removes `.infrastructure/`, `.larakube.json` and the Dockerfiles. Your Laravel source code, migrations and `.env` files are never touched, and you type the project name to confirm. Add `--image` to also delete the local Docker image.

## `doctor {--environment}`
The "Infrastructure Consultant." Scans your project and cluster for common issues and provides human-friendly fixes.
- **Checks**: `.env` health, manifest integrity, `/etc/hosts` resolution, cluster connectivity, and pod failures.

## `logs {service}`
The "Observer" tool. Tail the logs of any service to see exactly what's happening.
- **Multi-Service**: Tail multiple services simultaneously by using a comma-separated list: `larakube logs web,horizon`.
- **Tail Everything**: Use the `--all` flag to see a unified, color-coded stream of every container in your cluster.
- **Services**: `web` is the default; others include `node`, `horizon`, `reverb`, `queues` and `traefik`.
- **Visual alternative**: `larakube k9s` opens K9s scoped to your project; select a pod and press `l` for its logs.

## `share`
The "Live Preview" tool. Instantly expose your local project to the internet via a secure Cloudflare Tunnel.
- **Note:** Only available in the `local` environment.

## `ext:add {extension}`
The "Chemist" tool. Easily add PHP extensions (like `gd` or `bcmath`) to your project without touching a Dockerfile.

## `ext:remove {extension}`
The "Extension Remover." Remove a PHP extension from your project.

## `exec {command}`
The "Remote Command" tool. Run any command directly inside your running Kubernetes pod. No quotes required!
- **Example**: `larakube exec ls -la`

## `tunnel {service}`
The "Tunnel" tool. Creates a secure port-forwarding tunnel to your cluster's database services (MySQL, MariaDB, PostgreSQL, Valkey), so a GUI client can connect without exposing the database to the internet.
- **Port conflicts**: If the standard local port (such as `5432`) is taken, it picks the next free one and prints the address and user to connect with.
- **Several at once**: `larakube tunnel mysql redis` opens both.
