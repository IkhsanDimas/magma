# Dependencies - Siaga MAGMA
## Tim HADASAN - MAGMA API Hackathon 2026

Dokumen ini mencantumkan semua dependencies (library, framework, dan tools) yang digunakan dalam aplikasi Siaga MAGMA beserta lisensinya.

**Semua komponen yang tercantum di bawah ini adalah OPEN SOURCE** dan sesuai dengan persyaratan MAGMA API Hackathon 2026.

---

## Backend Dependencies (PHP/Composer)

### Framework & Core

| Package | Version | License | Purpose |
|---------|---------|---------|---------|
| `laravel/framework` | 13.46.0 | MIT | PHP web application framework |
| `laravel/sanctum` | 4.5.0 | MIT | API authentication |
| `laravel/tinker` | 3.2.0 | MIT | REPL for Laravel |
| `laravel/prompts` | 0.3.29 | MIT | Interactive CLI prompts |
| `laravel/serializable-closure` | 2.2.0 | MIT | Serialize closures |

### HTTP Client & API Integration

| Package | Version | License | Purpose |
|---------|---------|---------|---------|
| `guzzlehttp/guzzle` | 8.7.0 | MIT | HTTP client untuk MAGMA API |
| `guzzlehttp/promises` | 3.2.0 | MIT | Promises/A+ implementation |
| `guzzlehttp/psr7` | 3.6.1 | MIT | PSR-7 HTTP message library |
| `guzzlehttp/uri-template` | 2.0.1 | MIT | URI template expansion |

### Database & ORM

| Package | Version | License | Purpose |
|---------|---------|---------|---------|
| `doctrine/inflector` | 2.1.1 | MIT | String inflection |
| `doctrine/lexer` | 3.0.3 | MIT | Base lexer library |

### Date & Time

| Package | Version | License | Purpose |
|---------|---------|---------|---------|
| `nesbot/carbon` | 3.15.2 | MIT | Date and time library |
| `carbonphp/carbon-doctrine-types` | 3.2.1 | MIT | Carbon Doctrine types |

### Utilities

| Package | Version | License | Purpose |
|---------|---------|---------|---------|
| `ramsey/uuid` | 4.10.0 | MIT | UUID generation |
| `ramsey/collection` | 2.1.1 | MIT | Collections library |
| `brick/math` | 1.0.0 | MIT | Arbitrary-precision arithmetic |
| `voku/portable-ascii` | 2.1.1 | MIT | ASCII transliteration |
| `vlucas/phpdotenv` | 5.8.1 | BSD-3-Clause | Environment config loader |

### Filesystem

| Package | Version | License | Purpose |
|---------|---------|---------|---------|
| `league/flysystem` | 3.36.0 | MIT | Filesystem abstraction |
| `league/flysystem-local` | 3.35.3 | MIT | Local filesystem adapter |
| `league/mime-type-detection` | 1.17.0 | MIT | MIME type detection |

### Markdown & Text Processing

| Package | Version | License | Purpose |
|---------|---------|---------|---------|
| `league/commonmark` | 2.10.12 | BSD-3-Clause | Markdown parser |
| `league/config` | 1.2.0 | BSD-3-Clause | Configuration management |

### Email & Notifications

| Package | Version | License | Purpose |
|---------|---------|---------|---------|
| `egulias/email-validator` | 4.0.5 | MIT | Email validation |
| `tijsverkoyen/css-to-inline-styles` | 2.4.0 | BSD-3-Clause | CSS inlining for emails |

### Logging & Monitoring

| Package | Version | License | Purpose |
|---------|---------|---------|---------|
| `monolog/monolog` | 3.13.0 | MIT | Logging library |

### Symfony Components

| Package | Version | License | Purpose |
|---------|---------|---------|---------|
| `symfony/console` | 8.2.1 | MIT | Console component |
| `symfony/http-foundation` | 8.2.1 | MIT | HTTP foundation |
| `symfony/http-kernel` | 8.2.1 | MIT | HTTP kernel |
| `symfony/routing` | 8.2.1 | MIT | Routing component |
| `symfony/var-dumper` | 8.2.1 | MIT | Variable dumper |
| `symfony/process` | 8.2.1 | MIT | Process execution |
| `symfony/finder` | 8.2.1 | MIT | File/directory finder |
| `symfony/mailer` | 8.2.1 | MIT | Mailer component |
| `symfony/mime` | 8.2.1 | MIT | MIME type handling |
| `symfony/event-dispatcher` | 8.2.1 | MIT | Event dispatcher |
| `symfony/error-handler` | 8.2.1 | MIT | Error handling |
| `symfony/translation` | 8.2.1 | MIT | Translation component |
| `symfony/string` | 8.2.1 | MIT | String manipulation |
| `symfony/clock` | 8.2.0 | MIT | Clock abstraction |
| `symfony/css-selector` | 8.2.1 | MIT | CSS selector to XPath |
| `symfony/uid` | 8.2.1 | MIT | UUID/ULID generation |

### PSR Interfaces

| Package | Version | License | Purpose |
|---------|---------|---------|---------|
| `psr/container` | 2.0.2 | MIT | Container interface |
| `psr/http-client` | 1.0.3 | MIT | HTTP client interface |
| `psr/http-factory` | 1.1.0 | MIT | HTTP factory interface |
| `psr/http-message` | 2.0 | MIT | HTTP message interface |
| `psr/log` | 3.0.2 | MIT | Logger interface |
| `psr/simple-cache` | 3.0.0 | MIT | Simple cache interface |
| `psr/event-dispatcher` | 1.0.0 | MIT | Event dispatcher interface |
| `psr/clock` | 1.0.0 | MIT | Clock interface |

### Development Dependencies (require-dev)

| Package | Version | License | Purpose |
|---------|---------|---------|---------|
| `laravel/pint` | 1.32.3 | MIT | PHP code style fixer |
| `laravel/pail` | 1.3.0 | MIT | Log viewer |
| `laravel/pao` | 1.1.6 | MIT | PAO package |
| `phpunit/phpunit` | 12.5.48 | BSD-3-Clause | Testing framework |
| `mockery/mockery` | 1.6.15 | BSD-3-Clause | Mocking library |
| `fakerphp/faker` | 1.24.1 | MIT | Fake data generator |
| `nunomaduro/collision` | 8.9.6 | MIT | Error handling for CLI |
| `nunomaduro/termwind` | 2.4.1 | MIT | Terminal styling |
| `filp/whoops` | 2.19.4 | MIT | Error handler |
| `psy/psysh` | 0.12.24 | MIT | PHP REPL |

---

## Frontend Dependencies (JavaScript/NPM)

### Build Tools

| Package | Version | License | Purpose |
|---------|---------|---------|---------|
| `vite` | 8.0.0 | MIT | Build tool & dev server |
| `laravel-vite-plugin` | 3.1 | MIT | Laravel Vite integration |
| `concurrently` | 10.0.3 | MIT | Run multiple commands |

### CSS Framework

| Package | Version | License | Purpose |
|---------|---------|---------|---------|
| `tailwindcss` | 4.0.0 | MIT | Utility-first CSS framework |
| `@tailwindcss/vite` | 4.0.0 | MIT | Tailwind Vite plugin |

### Maps & Visualization

| Package | Version | License | Source | Purpose |
|---------|---------|---------|--------|---------|
| `leaflet` | 1.9.4 | BSD-2-Clause | CDN: https://unpkg.com/leaflet@1.9.4 | Interactive maps |
| OpenStreetMap | - | ODbL | https://www.openstreetmap.org | Map tiles data |

**Note**: Leaflet.js loaded via CDN, not installed via npm. Documented here for completeness.

---

## Runtime & System

### PHP Runtime

| Software | Version | License | Purpose |
|----------|---------|---------|---------|
| PHP | 8.5.13 | PHP License v3.01 | Server-side scripting |

### Database

| Software | Version | License | Purpose |
|----------|---------|---------|---------|
| SQLite | 3.x | Public Domain | Development database |
| MySQL | 8.0 (optional) | GPL v2 | Production database (optional) |

---

## Development Tools (Not Part of Deliverable)

These tools are used for development but are NOT included in the final application:

| Tool | Version | License | Purpose |
|------|---------|---------|---------|
| Laravel Herd | 2.4.0 | Proprietary | Local PHP development environment |
| VS Code | Latest | MIT | Code editor |
| Git | Latest | GPL v2 | Version control |
| GitHub Copilot | - | Proprietary | AI coding assistant |

**Note**: Development tools with proprietary licenses are allowed by competition rules as they are not part of the deliverable application.

---

## AI Tools Disclosure

As required by competition rules, we disclose the use of AI tools during development:

| AI Tool | Usage | Purpose |
|---------|-------|---------|
| GitHub Copilot | Code completion and suggestions | Accelerate coding |
| ChatGPT / Claude | Documentation, debugging consultation | Problem-solving assistance |

**Important**: All code generated by AI tools has been reviewed, tested, and understood by the team. We take full responsibility for the quality, security, and functionality of all code in this application.

---

## License Compliance Summary

### License Distribution:
- **MIT License**: 90+ packages (majority)
- **BSD-3-Clause**: ~10 packages (PHPUnit, Mockery, CommonMark, etc.)
- **BSD-2-Clause**: 1 package (Leaflet.js)
- **GPL v2**: 1 package (MySQL, optional)
- **PHP License**: 1 (PHP Runtime)
- **Public Domain**: 1 (SQLite)
- **ODbL**: 1 (OpenStreetMap data)

### Compliance Statement:

✅ **All packages included in the application are OPEN SOURCE**

✅ **All licenses are compatible with competition requirements**

✅ **No proprietary libraries are packaged with the application**

✅ **Attribution requirements are met**:
- MIT License: Retained in vendor packages
- BSD Licenses: Retained in vendor packages
- ODbL (OpenStreetMap): Attribution in footer ("Maps © OpenStreetMap contributors")

✅ **Development tools (VS Code, GitHub Copilot, Laravel Herd) are NOT part of the deliverable and therefore allowed to be proprietary**

---

## Third-Party Service Attribution

### MAGMA Indonesia API
- **Provider**: PVMBG (Pusat Vulkanologi dan Mitigasi Bencana Geologi)
- **Data License**: Public data from Indonesian government
- **Attribution**: "MAGMA Indonesia, PVMBG" displayed on all pages
- **Official URL**: https://magma.esdm.go.id

### OpenStreetMap
- **Provider**: OpenStreetMap contributors
- **Data License**: Open Database License (ODbL)
- **Attribution**: "Maps © OpenStreetMap contributors" in map footer
- **Official URL**: https://www.openstreetmap.org/copyright

### Leaflet.js
- **Provider**: Volodymyr Agafonkin & contributors
- **License**: BSD-2-Clause
- **Source**: https://leafletjs.com
- **CDN**: https://unpkg.com/leaflet@1.9.4

---

## Update History

| Date | Version | Changes |
|------|---------|---------|
| 2026-12-12 | 1.0 | Initial documentation for MAGMA API Hackathon 2026 submission |

---

## Verification

To verify the dependencies in this document match the actual project:

```bash
# Verify backend dependencies
composer show

# Verify frontend dependencies
npm list

# Check for security vulnerabilities
composer audit
npm audit
```

---

**Documented by**: Tim HADASAN
**Competition**: MAGMA API Hackathon 2026
**Last Updated**: 12 Desember 2026
