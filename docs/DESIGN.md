
Q1 Why did you reference Songs in the Playlist instead of embedding them?

ans: If a Song's details change like a title update - referencing ensures the Playlist sees the new title automatically. Embedding would require updating every single playlist that has that song.

Q2 Why did you reference the Artist in the Song model?

ans: To allow for faster queries like "Find all songs by Daft Punk" without needing to look up all albums first.