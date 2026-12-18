# 1. Set player spawnpoint in The End
execute as @a[tag=!end_spawned] in minecraft:the_end run spawnpoint @s 942 121 13

# 2. Teleport player to The End spawn
execute as @a[tag=!end_spawned] in minecraft:the_end run tp @s 942 121 13 0 0

# 3. Build a 5x5 obsidian platform centered at (942,120,13)
execute in minecraft:the_end run fill 940 120 11 944 120 15 obsidian

# 4. Mark player as initialized
execute as @a[tag=!end_spawned] run tag @s add end_spawned