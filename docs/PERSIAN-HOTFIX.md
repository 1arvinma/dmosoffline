# Persian interface hotfix — 2.0.2

The translation pass now runs at explicit rendering boundaries and after user interactions, without a global DOM mutation observer. Android language preferences are updated on the UI thread. Persian crash recovery remains armed while the app is active; a normal stop clears it. An unexpected failure returns the next launch to English without clearing campaign storage.

Android Settings includes Local diagnostics, showing the installed WebView version and the last captured native, renderer and JavaScript failures. Reports remain in private app storage and are not transmitted automatically.

Relationships is a section of Journal. Existing records, links, visibility flags and exports are retained. Legacy navigation requests open that section.

The desktop workspace has a bounded content scroll container. The dock uses the same sidebar width as the layout on either side. HP fractions and dice/music control order are isolated from RTL text direction.

Verification: 196 automated tests passed, including Journal relationship persistence and HP direction markup. Browser checks at desktop and 390px phone widths confirmed Persian reload, Journal sections, no horizontal document overflow on phone and no console errors. Android packages compile and retain the existing app identity and signing certificate. Physical-device Persian crash resolution remains unverified; browser checks cannot establish native Android stability.
