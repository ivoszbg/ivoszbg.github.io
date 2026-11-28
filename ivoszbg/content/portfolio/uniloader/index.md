+++
title = 'uniLoader'
group = 'uniLoader'
weight = 10
hideTitle = true
github = 'ivoszbg/uniLoader' # live stars, forks and last commit

[[links]]
name = 'source'
url = 'https://github.com/ivoszbg/uniLoader'

[[resources]]
src = 's21-ultra.jpg'
title = 'Galaxy S21 Ultra showing the uniLoader log with its ASCII art logo, ending in "Booting kernel..."'
+++

[uniLoader](https://github.com/ivoszbg/uniLoader) is a secondary bootloader that is capable of booting the upstream Linux kernel for Android and iOS-based devices. It allows embedding the kernel and DTB to it, making it a very minimalistic bootloader that doesn't require complex hardware drivers for stuff like storage. In fact, even MMU does not get enabled.

I have made it with the purpose to provide a small shim for avoiding vendor bootloader quirks. For example:
  - Exynos devices past 2016 leave decon's framebuffer refreshing disabled right before jumping to kernel, which makes initial debugging efforts when bringing up the platform to upstream linux hard
  - Some S-Boot releases have CNTFRQ_EL0 left unset, which causes issues since the linux timer driver cannot read its value and it SErrors. It either has to be set as a hardcoded frequency property in the DT, or passed via libfdt from uniLoader (the latter is cleaner, but still has to be implemented)
  
There are roughly 70 devices supported so far.
