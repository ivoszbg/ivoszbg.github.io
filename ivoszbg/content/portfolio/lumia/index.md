+++
title = 'Lumia 435 and 535 (MSM8x10, MSM8x12)'
group = 'Older work'
weight = 50

[[links]]
name = 'Mainline4Lumia'
url = 'https://github.com/Mainline4Lumia'

[[resources]]
src = 'lumia-535.jpeg'
title = 'Lumia 535 at an emergency shell after booting mainline Linux'

[[resources]]
src = 'lumia-435.jpg'
title = 'Lumia 435 showing two penguins and mainline Linux boot logs'
+++

MSM8x12 series SoCs are a cut-off version of MSM8x74. MSM8x12 feature 4 cores and MSM8x10 only 2. The biggest issue currently is that mainline does not have support for MDP3, which means that I'll have to write a driver for it if we want a working panel driver. Meanwhile the Adreno GPU should be doable with a small amount of changes, simpleDRM and a small hack that allows MESA to use simpleDRM.

All progress for {MSM8x10, MSM8x12} has been done under the [Mainline4Lumia project](https://github.com/Mainline4Lumia).
