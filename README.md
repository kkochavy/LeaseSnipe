# LeaseSnipe iOS

Native SwiftUI conversion of the LeaseSnipe MVP.

Open this project in Xcode:

```text
LeaseSnipeiOS/LeaseSnipe.xcodeproj
```

## Converted Features

- Native bottom tabs: Discover, Search, Saved, Compare, Profile
- Native onboarding for ZIP, radius, budget, target payment, brands, vehicle types, mileage, term, and down payment
- Local persistence using `UserDefaults`
- Aventura to Miami Beach lease inventory model
- Snipe Score calculation and score explainer sheet
- Contract duration display on lease cards and compare cards
- Search by model, brand, dealer, and vehicle type
- Brand chips and vehicle-type chips
- Max monthly and min score sliders
- Double-tap exact numeric editing for slider values
- Add Profile flow using an in-app SwiftUI sheet
- Saved deals
- Compare up to 3 deals
- Quick payment calculator
- Native app icon and accent color

## Notes

This is a native app shell with beta sample inventory. A production App Store version should connect `LeaseData` to a live backend feed or dealer/manufacturer offer ingestion service before claiming live market coverage.

Full iOS simulator builds require full Xcode. This environment only has Command Line Tools, so the source was syntax-checked with `swiftc -parse`.
