# Changing the work section

Open index.html locally in a browser. Keep the folder together.

1. Copy your MP4 (H.264 video with AAC audio) or WebM clip into media. Optionally add a matching JPG poster there.
2. Open videos.js in a text editor. Each line corresponds to one numbered space. Replace the values between quotes, keeping the commas. For example

    {category:"Brand Films", title:"Your title", file:"media/film.mp4", poster:"media/cover.jpg", ratio:"16/9"},

3. Save and refresh. Use forward slashes. Leave poster blank for no poster. The ratio sets the initial shape (9/16 for vertical, 1/1 for square). The player uses the actual dimensions after loading. Set file back to "" to clear the space. Change the category or title freely and move whole lines to reorder them. Keep commas between entries.

Edit copy in index.html, layout in style.css and scroll timing in studio.js. No build step or server is required.


## Service introduction

Only the supplied download (7).jpg is used, as assets/sail.jpg in Brand Films. AI Visuals and AI UGC have empty square and portrait framing guides. To supply your own pictures later, place them in assets and set the two serviceArt paths in studio.js in that order. Leave both blank to keep the guides. Reduced motion shows the service text in order and omits empty guides. Work uses videos.js independently.