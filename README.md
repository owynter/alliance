# Alliance Insurance — Static Demo

Preview build of the redesigned Alliance Insurance Services website. This is a static snapshot of the in-progress WordPress theme, deployed for client review before we commit to building the full custom theme.

**Live preview:** deployed to Vercel from the `demo` branch.

## What's included

16 marketing pages plus the home page:

- Home — `/`
- Insurance — All Plans, Health, Auto, Property, Other Insurance Plans, Health Insurance Quote
- Customer Care — Get a Quote, Claims Center, Make a Payment, Client Stories
- Resources — Forms and Brochures
- About — About, Alliance History, Our Team, Our Network, Contact Us

## What's not in this demo

- Legal pages (Privacy, Terms), FAQ, Brand Guide, Articles — these exist in the source theme but are excluded from the demo.
- Real photography — the design currently uses pattern textures and gradients; photo treatments are pending.
- CMS-driven content — page copy is rendered from the theme's hard-coded defaults via an ACF shim.

## How it was built

Pages rendered from the in-progress `alliance-insurance-theme` WordPress theme running under [wp-playground-cli](https://wordpress.github.io/wordpress-playground/cli/), then crawled to static HTML with `wget` and cleaned up (asset paths normalized, WP cruft stripped, internal links rewritten).

Source theme lives in a separate working repo. This branch is presentation-only.
