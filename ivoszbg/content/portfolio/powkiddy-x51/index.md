+++
title = 'Powkiddy X51 (Actions ATM7051)'
group = 'Older work'
weight = 30

[[links]]
name = 'blog post'
url = '/blog/powkiddy-x51/'

[[resources]]
src = '1-penguins.webp'
title = 'Powkiddy X51 with its shell open, showing four penguins and mainline Linux boot logs on the display'
+++

The Powkiddy X51 handheld console is relatively tricky to develop mainline support for, because there are no official kernel sources, nor any kind of documentations for this platform. Both Powkiddy and Actions Semiconductor ignored all my emails, so a lot of things had to be reverse-engineered. Thankfully there also ancient kernel sources for a somewhat similar platform, from where I can borrow information about some registers.

There are still some essential things that have to be brought up. For example:
- due to the lack of information I only managed to write a partial pinctrl driver. It doesn't include any pin groups nor funcs, only gpio.
- the SDMMC might be a bit difficult to bring up. Device trees suggest that ATM7051 isn't using DMA for that, which is a bit... weird. The upstream driver only has DMA support.
- there's absolutely no nand drivers for Actions SoCs. Anywhere. And I'm not gonna put in the effort to reverse engineer it for such a weak platform.
- the GPU driver isn't open sourced. We can use proprietary blobs with hacks, but that'll never land in mainline.
- the keys aren't wired through GPIO, but the pmic. That's bad since we only have regulators functionality for the PMIC upstream.
