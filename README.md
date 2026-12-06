# QR Code

> **Credits:** This control is a revamp of [PCF QR Code](https://github.com/rajyraman/PCF-QR-Code) by **[Natraj Yegnaraman](https://github.com/rajyraman)** ([Dreaming in CRM](https://dreamingincrm.com)). The idea of turning a field into a QR code right on the form or canvas screen, with its colour and size settings, is Natraj's. This version rebuilds it on Fluent UI v9 and adds the features below. See [ORIGIN.md](ORIGIN.md).

Shows a QR code for a text, URL, e-mail or phone field, or for a link built from it (for example `https://contoso.com/orders/{0}`). People can download the code as a PNG or SVG to print or share.

![Preview](docs/preview.png)

## Works with
- [x] Model-driven apps
- [x] Canvas apps
- [ ] Power Pages (not tested)

## What's new compared with the original

| | Original (v1.2.0) | Revamp (v2.0.0) |
|---|---|---|
| Rendering | Canvas image (qrcode.react 0.9) | Sharp SVG (qrcode.react 4.2) |
| Content | The field value | The field value, or a link built from it with **Content format** (`https://.../{0}`, `mailto:{0}`, `tel:{0}`) |
| Field types | Single line of text | Text, URL, e-mail, phone and multiple lines of text |
| Size | Fixed number, 128 by default | A number, or fit the available width (up to 256) |
| Colours and size | Bound properties | Plain settings with the same names; unreadable colours fall back to black on white |
| Error correction | Fixed (Low) | Low, Medium, Quartile or High |
| Download | No | PNG (at least 512 px) or SVG |
| Show the text | No | Optional, under the code |
| Empty field | Grey box with "No Content" | Fluent placeholder |
| Text too long | Control breaks | A clear message |
| Accessibility | Unlabelled image | Announced as "QR code for …" |
| Field security | Not handled | Hidden (****) when the user can't read the field |
| Size of the bundle | React bundled in | 23 KB (production build); React and Fluent come from the platform |

## Install
1. Download `QRCode_managed.zip` from the latest release.
2. In [make.powerapps.com](https://make.powerapps.com): **Solutions → Import solution**, then pick the zip.

To build it yourself, see [Build](#build).

## Set up

### Model-driven app
1. Open the form in the form designer and select a text, URL, e-mail, phone or multiline text field.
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
| Content (`content`) | Text, URL, E-mail, Phone, Multiline text | | What to encode |
| Content format | Text | | `{0}` is replaced by the value, e.g. `https://contoso.com/orders/{0}`. Without `{0}` the value is added at the end, so `tel:` works |
| Size (pixels) (`size`) | Whole number | Fit the width, up to 256 | 64 to 1024 |
| Foreground colour (`foregroundColour`) | Colour | `#000000` | Keep it dark on a light background so phones can scan it |
| Background colour (`backgroundColour`) | Colour | `#ffffff` | |
| Error correction | Low / Medium / Quartile / High | Medium | How much of the code can be covered or damaged and still scan |
| Show the text | Yes / No | No | The encoded text under the code |
| Allow download | Yes / No | Yes | A Download button with PNG and SVG |
| Alignment | Start / Centre | Start | |

## Upgrading from the original
This is a **separate control** (namespace `PcfRevamp`), so it can be installed next to the original. **Size**, **Foreground colour** and **Background colour** keep their names, but they are now plain settings, not bound properties: type the value instead of picking a field.
1. Import this solution.
2. On each form or screen, add **QR Code** and copy the size and colours across.
3. Remove the old control, save and publish.
4. When nothing uses the old control, you can delete the original solution.

## Build

Needs Node.js 18 or later. To package a solution you also need the [Power Platform CLI](https://learn.microsoft.com/power-platform/developer/cli/introduction).

```bash
npm install
npm run build      # build the control
npm start          # open the test harness at http://localhost:8181
npm test           # unit tests for content format, size and colours
```

Package a solution:
```bash
pac solution init --publisher-name PcfRevamp --publisher-prefix pcfr --outputDirectory solution
cd solution
pac solution add-reference --path ..
dotnet build -c Release   # bin/Release/solution.zip (managed: set SolutionPackageType to Managed in the .cdsproj)
```

## Changelog
- **2.0.0**: Fluent UI v9 revamp: SVG rendering, content format, fit-to-width, error correction, PNG/SVG download, text under the code, accessibility, field security.
- 1.2.0 and earlier: original control by Natraj Yegnaraman.

## License
MIT. Original © 2019 Natraj Yegnaraman. Revamp © 2026 PCF Revamp contributors. QR generation by [qrcode.react](https://github.com/zpao/qrcode.react) (ISC). See [LICENSE](LICENSE).
