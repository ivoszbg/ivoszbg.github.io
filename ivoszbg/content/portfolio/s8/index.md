+++
title = 'Samsung Galaxy S8 (Exynos 8895)'
group = 'Older work'
weight = 20
status = 'upstream since 6.13'

[[links]]
name = 'device tree in mainline'
url = 'https://git.kernel.org/pub/scm/linux/kernel/git/torvalds/linux.git/tree/arch/arm64/boot/dts/exynos/exynos8895-dreamlte.dts'

[[resources]]
src = 's8.jpg'
title = 'Galaxy S8 showing the GNOME power settings'
+++

The Samsung Galaxy S8 is definitely not an easy platform to work on. Its high-end exynos SoCs (even for 2017) has a large amount of buses like I2Cs, UARTs, HSI2Cs. Support for the device and the SoC I have gotten upstream since 6.13. Amongst the things that will be brought up in the future are USB, UFS, DECON and Mali G71 via Panfrost.
