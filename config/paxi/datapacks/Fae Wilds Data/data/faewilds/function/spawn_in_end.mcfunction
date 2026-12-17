execute as @s in minecraft:the_end run spawnpoint @s 900 64 900
execute as @s in minecraft:the_end run tp @s 900 64 900
execute as @s give @s minecraft:blindness 5 0 true
execute as @s give @s minecraft:slow_falling 30 0 true
execute as @s give @s minecraft:resistence 600 4 true
execute as @s give @s minecraft:regeneration 600 0 true
execute as @s run tag @s add has_joined
