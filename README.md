# SIAGA MAGMA - Project Structure

## Root Directory (Laravel Standard + Archive)

\\\
TEAM MAGMA/
├── app/                          # Laravel application core
├── bootstrap/                    # Laravel bootstrap files
├── config/                       # Laravel configuration
├── database/                     # Database migrations & seeders
├── public/                       # Public web root
│   ├── assets/
│   │   └── guidance/
│   │       └── icons/            # 29 guidance icons (organized)
│   │           ├── kit-1-masker.jpg
│   │           ├── kit-2-dokumen.jpg
│   │           ├── kit-3-air-makanan.jpg
│   │           ├── kit-4-p3k.jpg
│   │           ├── kit-5-senter.jpg
│   │           ├── level-1/      # 6 step icons
│   │           ├── level-2/      # 6 step icons
│   │           ├── level-3/      # 6 step icons
│   │           └── level-4/      # 6 step icons
│   ├── css/
│   │   └── styles.css
│   └── js/
│       ├── app.js
│       ├── data.js
│       └── api-integration.js
├── resources/                    # Laravel resources
│   └── views/
│       └── siaga.blade.php       # Main application view
├── routes/                       # Laravel routes
├── storage/                      # Laravel storage
├── tests/                        # Laravel tests
├── _archived_source_images/      # Source images (archived, not used in production)
│   ├── folder lev 1/
│   ├── lev 2/
│   ├── lev 3/
│   ├── lev 4/
│   ├── gabungan/
│   ├── testing foto/
│   └── utama/
├── .env                          # Environment configuration
├── .gitignore
├── composer.json
├── artisan
└── README.md                     # Project documentation
\\\

## Public Assets Structure

\\\
public/assets/guidance/icons/
├── kit-1-masker.jpg              # Emergency kit: Masker N95
├── kit-2-dokumen.jpg             # Emergency kit: Dokumen penting
├── kit-3-air-makanan.jpg         # Emergency kit: Air & makanan
├── kit-4-p3k.jpg                 # Emergency kit: P3K
├── kit-5-senter.jpg              # Emergency kit: Senter & power bank
│
├── level-1/                      # Level I - Normal
│   ├── monitor-info.jpg
│   ├── evac-route.jpg
│   ├── pga-contact.jpg
│   ├── safe-zone-ban.jpg
│   ├── rain-lahar.jpg
│   └── emergency-bag.jpg
│
├── level-2/                      # Level II - Waspada
│   ├── safe-zone-ban.jpg
│   ├── ash-wind.jpg
│   ├── emergency-bag.jpg
│   ├── vehicle-fuel.jpg
│   ├── evac-route.jpg
│   └── mask-goggles.jpg
│
├── level-3/                      # Level III - Siaga
│   ├── emergency-bag.jpg
│   ├── seal-house.jpg
│   ├── mask-goggles.jpg
│   ├── safe-zone-ban.jpg
│   ├── livestock-safe.jpg
│   └── evacuate-now.jpg
│
└── level-4/                      # Level IV - Awas
    ├── evacuate-now.jpg
    ├── priority-vulnerable.jpg
    ├── monitor-info.jpg
    ├── mask-goggles.jpg
    ├── utilities-off.jpg
    └── bridge-lahar.jpg

Total: 29 icon files (5 kit + 24 level-specific)
\\\

## Cleaned Files

### Removed (No longer needed):
- ✅ All .md files except README.md (24 documentation files)
- ✅ Hero scene images (level-1.jpg, level-2.jpg, level-3.jpg, level-4.jpg)
- ✅ Backup folders (old-hero-backup/, old-kit-backup/)
- ✅ Duplicate kit icons in level subfolders

### Archived (For reference only):
- ✅ _archived_source_images/ (42 original image files from generation process)

## Key Changes Summary

1. **Tab Panduan**: Now integrated with drawer (460px, right-side panel)
2. **Emergency Kit**: Changed from checklist to educational info cards with images
3. **Folder Structure**: Clean Laravel standard + organized assets
4. **Documentation**: Removed redundant .md files, kept only README.md

## Notes
- All images are anime-style illustrations
- Icons are level-specific (each level has unique set)
- Emergency kit icons are shared across all levels
- Source images archived for reference but not used in production
