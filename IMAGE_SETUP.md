# Image Setup Guide

All images have been updated to use a centralized configuration. Here's how to set up your images:

## Image Structure

Create the following folder structure in your `public` directory:

```
public/
  images/
    products/
      stroller-1.jpg
      stroller-2.jpg
      stroller-3.jpg
      walker-1.jpg
      walker-2.jpg
      crib-1.jpg
      crib-2.jpg
      crib-3.jpg
      toys-1.jpg
      toys-2.jpg
      toys-3.jpg
      care-1.jpg
      care-2.jpg
      clothing-1.jpg
      clothing-2.jpg
      accessories-1.jpg
      accessories-2.jpg
    hero/
      hero-1.jpg
      hero-2.jpg
      hero-3.jpg
      lifestyle.jpg
    categories/
      strollers.jpg
      toys.jpg
      clothing.jpg
      cribs.jpg
      care.jpg
      accessories.jpg
    placeholder.jpg
```

## How to Update Images

1. **Replace image files**: Place your actual product images in the `public/images/` folders
2. **Update image paths**: Edit `src/config/images.ts` to change image paths if needed
3. **All components automatically use the new images** - no need to update individual files!

## Image Configuration File

All images are configured in `src/config/images.ts`. You can:
- Change image paths
- Add new images
- Update image arrays

## Image Sizes Recommended

- **Product images**: 500x500px to 800x800px
- **Hero images**: 1400x800px or larger
- **Category images**: 600x400px
- **Lifestyle images**: 1920x1080px or larger

## Using Your Own Images

Simply replace the image files in the `public/images/` folders with your actual product photos. The file names should match what's in `src/config/images.ts`.

