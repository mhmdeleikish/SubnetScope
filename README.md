# SubnetScope

Explore IPv4 address ranges, usable hosts and binary masks with an interactive CIDR calculator.

![Example screen](preview.png)

## Run locally

Download and extract this repository. Open `index.html` in a modern browser. No build step, server, API key or internet connection is needed. Inputs stay in the current tab.

## Example

Move the prefix slider to /26 for 192.168.10.142. The block starts at .128, ends at .191 and contains 62 usable hosts. **Next subnet** jumps to .192.

Integer arithmetic avoids signed 32-bit overflow. The block size is 2^(32 − prefix). The calculator treats /31 as a point-to-point link and /32 as a host route. It calculates theoretical ranges without removing reserved address space.

## Implementation

Vanilla JavaScript, semantic HTML and responsive CSS. The UI lives in `index.html`, the calculations and rendering in `app.js`, and the layout in `style.css`.

## Browser tests

With Python 3.10+ installed, run these commands from the project folder.

```sh
python -m pip install playwright
python -m playwright install chromium
python test_app.py
```

The tests use a local file URL and check example results, edge cases and mobile layout. Set the optional `CHROMIUM` environment variable to use an existing Chromium executable.
