# QR Code

By **[Natraj Yegnaraman](https://github.com/rajyraman)** ([Dreaming in CRM](https://dreamingincrm.com)). Version 2.0 rebuilds the control on Fluent UI v9; see [What's new in 2.0](#whats-new-in-20) and the [Changelog](#changelog).

Shows a QR code for a text field, or for a link built from it (for example `https://contoso.com/orders/{0}`). People can download the code as a PNG or SVG to print or share.

![Preview](docs/preview.png)

## Works with
- [x] Model-driven apps
- [x] Canvas apps
- [ ] Power Pages (not tested)

## What's new in 2.0

| | 1.2.0 | 2.0.0 |
|---|---|---|
| Rendering | Canvas image (qrcode.react 0.9) | Sharp SVG (qrcode.react 4.2) |
| Content | The field value | The field value, or a link built from it with **Content format** (`https://.../{0}`, `mailto:{0}`, `tel:{0}`) |
| Size | Fixed number, 128 by default | A number, or fit the available width (up to 256) |
| Colours | Used as given | Unreadable colours fall back to black on white |
| Error correction | Fixed (Low) | Low, Medium, Quartile or High |
| Download | No | PNG (at least 512 px) or SVG |
| Show the text | No | Optional, under the code |
| Empty field | Grey box with "No Content" | Fluent placeholder |
| Text too long | Control breaks | A clear message |
| Accessibility | Unlabelled image | Announced as "QR code for …" |
| Field security | Not handled | Hidden (****) when the user can't read the field |
| Size of the bundle | React bundled in | 23 KB (production build); React and Fluent come from the platform |

## Install
1. Download `PCFQRCode_managed.zip` from the latest release.
2. In [make.powerapps.com](https://make.powerapps.com): **Solutions → Import solution**, then pick the zip.

To build it yourself, see [Build](#build).

## Set up

### Model-driven app
1. Open the form in the form designer and select a **single line of text** field.
2. **Components → + Component → QR Code**.
3. Optionally set **Content format**, **Size** and the other properties.
4. Save and publish.

Tip: to show the code next to the field rather than instead of it, add the field to the form a second time and put the control on that copy.

### Canvas app
1. **Insert → Get more components → Code → QR Code** (code components must be allowed in the environment).
2. Set **Content** to any text, for example `ThisItem.'Order Number'` or `"https://contoso.com/orders/" & ThisItem.ID`.

## Properties

| Property | Type | Default | Description |
|---|---|---|---|
| Content (`content`) | Single line of text | | What to encode |
| Content format | Text | | `{0}` is replaced by the value, e.g. `https://contoso.com/orders/{0}`. Without `{0}` the value is added at the end, so `tel:` works |
| Size (pixels) (`size`) | Whole number | Fit the width, up to 256 | 64 to 1024 |
| Foreground colour (`foregroundColour`) | Colour | `#000000` | Keep it dark on a light background so phones can scan it |
| Background colour (`backgroundColour`) | Colour | `#ffffff` | |
| Error correction | Low / Medium / Quartile / High | Medium | How much of the code can be covered or damaged and still scan |
| Show the text | Yes / No | No | The encoded text under the code |
| Allow download | Yes / No | Yes | A Download button with PNG and SVG |
| Alignment | Start / Centre | Start | |

## Upgrading from 1.2.0
2.0 keeps the control's name (`RYR.PCFQRCodeComponent.PCFQRCode`) and the **content**, **size**, **foregroundColour** and **backgroundColour** properties with the same types, so importing it over 1.2.0 upgrades the forms and screens that already use it; existing settings carry across. The new properties all have defaults.

## Build

Needs Node.js 22 or later (the unit tests use its built-in TypeScript support). To package a solution you also need the [Power Platform CLI](https://learn.microsoft.com/power-platform/developer/cli/introduction).

```bash
npm install
npm run build      # build the control
npm start          # open the test harness at http://localhost:8181
npm test           # unit tests for content format, size and colours
```

Package the solution in `Solution/PCFQRCode` (publisher Natraj Yegnaraman, prefix `ryr`), as the build workflow does:
```bash
cd Solution/PCFQRCode
msbuild /restore /t:rebuild   # or: dotnet build
```

## Changelog
- **2.0.0**: rebuilt on Fluent UI v9: SVG rendering, content format, fit-to-width, error correction, PNG/SVG download, text under the code, accessibility, field security.
- 1.2.0 and earlier: see the git history.

## License
MIT. © 2019 Natraj Yegnaraman. QR generation by [qrcode.react](https://github.com/zpao/qrcode.react) (ISC). See [LICENSE](LICENSE).
