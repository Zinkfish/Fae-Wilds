scoreboard players set @a tp 0
execute in minecraft:the_end run teleport @a[scores={tp=0}] ~ ~ ~
setblock ~ 99 ~ minecraft:bedrock destroy
execute as @a at @s run spreadplayers 0 0 800 1600 true @s
execute as @a at @s run execute if block ~ ~-1 ~ air run function endspawn:tp
execute in minecraft:the_end run setblock 0 99 0 minecraft:bedrock destroy
effect give @s minecraft:resistance 10 255 true
effect give @s minecraft:blindness 3 0 true
clear @s
execute as @a at @s run spawnpoint @s ~ ~ ~
scoreboard players set @a tp 1