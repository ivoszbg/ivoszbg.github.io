+++
title = 'Achievements'
date = 2024-09-25T18:47:52+03:00

# Sections of the page, in order. Every folder next to this file is one entry;
# its `group` picks the section and `weight` the order inside it.
[[groups]]
name = 'Recent work'
heading = 'Recent work (2025 onwards)'

[[groups]]
name = 'uniLoader'

[[groups]]
name = 'Older work'
heading = 'Older work (2024 and earlier)'

[[groups]]
name = 'U-Boot'
intro = "In order to avoid the stock BL's limitations, I've gotten u-boot working on few devices:"

# Entries are only shown on this page, they don't get pages of their own.
[[cascade]]
[cascade.build]
render = 'never'
list = 'local'
[cascade._target]
kind = 'page'
+++
