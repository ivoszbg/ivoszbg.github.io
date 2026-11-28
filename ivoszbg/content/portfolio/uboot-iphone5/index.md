+++
title = 'iPhone 5'
group = 'U-Boot'
weight = 10

[[resources]]
src = '1-iphone5.jpg'
title = 'iPhone 5 at a U-Boot prompt'

[[resources]]
src = '2-laemu.jpg'
title = 'Legacy Apple Emulator window showing U-Boot loading a FIT image'
+++

There were many issues. To begin with, S5L8950x either entirely doesn't have VBAR, or Apple's implementation of it is broken, so I had to disable it. Then there were a ton of small issues here and there, which I fixed thankfully due to an emulator that I specifically wrote for S5L8950x, called "Legacy Apple Emulator". Then I had another memory issue, where parsing the framebuffer address via DT was broken, so I had to fix that as well. And finally I brought up USB! - well, partially, since it probably needs some PHY and DWC2 config work. Only USB plug-in detection works for now.
