# iOS placeholder files

This folder contains minimal placeholder files to prepare the project for future iOS work.

What this includes:
- `Podfile` — CocoaPods entry for React Native dependencies
- `AppDelegate.h` / `AppDelegate.m` — minimal AppDelegate implementation
- `Info.plist` — basic app metadata (bundle identifier, display name)

How to generate a full iOS project later:
1. On a macOS machine with Xcode and CocoaPods installed, run:

```bash
npx react-native init TempProject --version 0.72.17
# copy the generated ios/ folder into this project or run `npx react-native eject` when supported
pod install --project-directory=ios
```

2. Update bundle identifier and any native settings in Xcode.

This placeholder is intentionally small so it can be committed from Windows and expanded on macOS.
