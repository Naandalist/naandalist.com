---
name: 'PDF Tools: Scan, Merge, Sign'
description: 'A free Android app to scan, merge, sign, and protect PDFs, all on the phone.'
longDescription:
  - 'PDF Tools bundles a document scanner and a full set of PDF tools in one Android app: merge, split, rearrange, sign, watermark, redact, compress, OCR, and password protection. Everything is processed on the phone, so files never leave the device and no account is needed.'
  - 'It is built on an MIT-licensed open-source app. I turned it into my own published product: a new package identity, a rebuilt visual identity, Google AdMob native ads, the Play Store listing, and a landing page with privacy policy and terms.'
tags: ['Mobile']
type: ['Mobile']
asset: '/static/projects/mobile-app-pdftool.webp'
fallback: '/static/projects/mobile-app-pdftool.webp'
link: 'https://play.google.com/store/apps/details?id=com.naandalist.pdf_tools'
github: 'https://github.com/Naandalist/pdftools'
date: 'November 2026'
updated: 2026-12-11
techStack: ['Kotlin', 'Android Studio', 'Gradle', 'Jetpack Compose', 'PdfBox-Android', 'CameraX', 'OpenCV', 'ML Kit', 'Google AdMob']
category: 'Productivity'
platforms: ['Android 7.0+']
price: 'Free (ad-supported)'
---

PDF Tools is a native Android app for everyday document work: scanning paper, then merging, splitting, signing, compressing, and protecting PDFs. Every tool and the scanner run on the device, with no upload step and no sign-in.

![PDF Tools app screenshot](./thumbnail-pdftool.webp)

## Where It Comes From

The app builds on an open-source PDF toolkit released under the MIT license, and its credits stay in the repository. The PDF engine, scanner, OCR, and viewer come from that foundation. I did not write them from scratch, and I would rather say so than imply otherwise. My work is everything that turns a working codebase into a product I publish and maintain under my own name.

## My Role

I took the project from a copy of the source to a released Play Store app, owning each decision along the way.

- **Identity.** A new package name (`com.naandalist.pdf_tools`), a new upload key, and a rebranded app name, icon, and colors, so it is a separate app on Google Play.
- **Monetization.** Google AdMob native ads placed inline between the tool cards, never in the scanner, the camera, or the viewer. I iterated on the ad card until it passed AdMob's native ad validator and matched the app theme.
- **Release.** Release builds are minified with R8 and bundled for every ABI, with the signing key kept outside the repository. A checklist tracks the Play Console steps, such as the data safety form, the ads declaration, and the permission declarations.
- **Store presence.** The listing copy, a redesigned set of screenshots and feature graphic, and a landing page with a privacy policy, terms, and `app-ads.txt`.

## What the App Does

| Area | Tools |
| --- | --- |
| Scan | Documents, books, ID cards, and whiteboards, with automatic page detection and searchable output. |
| Combine and split | Merge, split, split by text, alternate and mix pages, zip. |
| Arrange pages | Reorder, rotate, crop, and put several pages on one sheet. |
| Fill and mark up | Sign, watermark, page numbers, and redact. |
| Protect and shrink | Compress, OCR, and add or remove a password. |
| Automate | Chain tools together and run them on many PDFs at once. |
| Read and organize | A built-in viewer and folders for saved files. |

## Architecture

The app is a single Android module in Kotlin with [Jetpack Compose](https://developer.android.com/compose) for the UI. [PdfBox-Android](https://github.com/TomRoush/PdfBox-Android) handles PDF editing, and Android's own renderer plus [Jetpack PDF](https://developer.android.com/jetpack/androidx/releases/pdf) handle rendering and the viewer. The scanner combines [CameraX](https://developer.android.com/media/camera/camerax) with [OpenCV](https://opencv.org/) for page detection, and [ML Kit](https://developers.google.com/ml-kit) provides on-device text recognition for OCR.

Because nothing is sent to a server, privacy is a property of the design rather than a promise. Google Drive sync exists in the code but is switched off with a feature flag until it is ready, which also keeps the app clear of the extra review that sensitive Drive access requires.

## Challenge: Ads in a Privacy-First App

An app that advertises "your files never leave your phone" still has to be honest once ads arrive. I removed the old "no ads" claims, kept ads out of any screen where a stray tap could cost the user their work, and wrote a privacy policy that says plainly that AdMob collects the advertising ID while documents still stay on the phone.

## Challenge: A Permission Play Scrutinizes

Listing every PDF on the phone needs all-files access, a restricted permission on Google Play that requires a declared core use case. I track it in the release checklist and weigh it against the lighter file picker, because a rejected permission declaration blocks the whole release.

## Why It Matters

PDF Tools shows the part of mobile work that begins after the code runs: identity, licensing, store policy, and a release pipeline. It is also a reminder that a good open-source foundation deserves clear credit and a product that is honest about what it does.
