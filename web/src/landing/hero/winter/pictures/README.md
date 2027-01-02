# The snow pictures

These pictures are the snow that lies on the launcher card and on Snappy in
the hero. You need new ones when the card's shape, the size of Snappy or
Snappy himself changes.

Torchsnap's own code paints them, so the snow looks as it does in the app. It
is in [`windows/launcher/snow/`](https://github.com/jakobwesthoff/torchsnap/tree/main/crates/torchsnap-app/src/windows/launcher/snow)
of the app. The four files `noise.rs`, `figure.rs`, `profile.rs` and
`paint.rs` do the painting. They need nothing else of the app, only the
`image` crate. Copy them without their test modules into a small Rust program
of your own that does this:

1. Load `snappy-original-1024.png`, scale it to 384 pixels and read it with
   `Figure::read`. The `Stand` you pass along says where Snappy stands on the
   card, in CSS pixels from the card's top left corner.
2. Build a `CardSnow` from the card, this figure and the values below.
3. Save what `paint::card_picture` and `paint::front_picture` return as PNG.
   The first is the snow on the card, which lies behind Snappy. The second is
   the snow on his head and in front of his feet.

The current pictures were painted with these values:

| Value | Setting |
|---|---|
| Card width | 327, 416 and 520, one pair of pictures each |
| `corner_radius` | 16 |
| `growth` | `(6.0 / 12.0).powf(0.8)`, the sixth of the app's twelve steps |
| `noise` | `Noise::new(7)`, the seed the app uses |
| `parted` | `false` |
| `Stand` | `size` 170, `top` -138, `left` so that Snappy is centred |
| `ground` of the `Stand` | the lower edge of Snappy's feet in the scaled picture: its lowest row with an alpha above 200, about 5.4 |
| `ceiling` | -182 |
| `scale` | 2 |

Each picture comes with an `Area` that says where it goes, measured from the
card's top left corner. `LyingSnow.astro` holds these places and the card
widths, so change them there when they change here.
