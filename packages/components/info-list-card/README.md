# @cspl/info-list-card

`InfoListCard` renders a bordered card containing rows with:

- an optional circular icon/image slot
- title + subtitle text
- one or more inline link actions
- dotted separators between rows

Primary contract shape:

- `widgetHeader`: optional section title config
- `configuration.theme`: `"light"` or `"dark"`
- `items[].title`
- `items[].subTitle`
- `items[].ctas[]`
- `items[].media` (image)
- `items[].icon` (icon token + colors)

Legacy fields (`description`, `links`, `slotIcon`, `slotImage`) are still supported for backward compatibility.
