-- BuildBlockyHero.server.lua
-- Paste this whole file into Roblox Studio:
--   View tab > Command Bar > paste > press Enter
-- It builds the full "Blocky Hero saves the city" scene in one go.
-- Then press Play.

local Workspace = game:GetService("Workspace")
local Lighting = game:GetService("Lighting")

-- Clean up old build if you run it again
for _, name in ipairs({"BlockyHeroMap", "BlockyHeroGui"}) do
	local old = Workspace:FindFirstChild(name)
	if old then old:Destroy() end
end

local function part(parent, name, size, pos, color, material)
	local p = Instance.new("Part")
	p.Name = name
	p.Size = size
	p.Position = pos
	p.Anchored = true
	p.Color = color
	p.Material = material or Enum.Material.SmoothPlastic
	p.TopSurface = Enum.SurfaceType.Smooth
	p.BottomSurface = Enum.SurfaceType.Smooth
	p.Parent = parent
	return p
end

local folder = Instance.new("Folder")
folder.Name = "BlockyHeroMap"
folder.Parent = Workspace

-- Ground & city floor
part(folder, "Ground", Vector3.new(240, 2, 80), Vector3.new(0, -1, 0), Color3.fromRGB(90, 170, 80), Enum.Material.Grass)

-- Buildings (left side)
local buildingData = {
	{ x = -85, h = 28, color = Color3.fromRGB(240, 170, 60) },
	{ x = -62, h = 40, color = Color3.fromRGB(220, 90, 90) },
	{ x = -40, h = 24, color = Color3.fromRGB(90, 160, 230) },
	{ x = 70,  h = 32, color = Color3.fromRGB(150, 100, 220) },
	{ x = 95,  h = 22, color = Color3.fromRGB(240, 200, 80) },
}
for i, b in ipairs(buildingData) do
	local building = part(folder, "Building" .. i, Vector3.new(16, b.h, 14),
		Vector3.new(b.x, b.h / 2, -22), b.color, Enum.Material.Concrete)
	-- windows
	for row = 1, math.floor(b.h / 6) do
		for col = 1, 3 do
			part(folder, "Window", Vector3.new(2.4, 2.4, 0.4),
				Vector3.new(b.x - 4 + (col - 1) * 4, 4 + row * 5, -14.8),
				Color3.fromRGB(255, 240, 160), Enum.Material.Neon)
		end
	end
end

-- Lava river (right side, rising look)
local lava = part(folder, "Lava", Vector3.new(46, 2, 60), Vector3.new(52, 1, 0),
	Color3.fromRGB(255, 90, 20), Enum.Material.Neon)
local lavaLight = Instance.new("PointLight")
lavaLight.Color = Color3.fromRGB(255, 120, 40)
lavaLight.Brightness = 2
lavaLight.Range = 40
lavaLight.Parent = lava

-- Platforms over the lava
local platforms = {
	{ x = 38, y = 8 },
	{ x = 52, y = 13 },
	{ x = 66, y = 18 },
}
for i, pl in ipairs(platforms) do
	part(folder, "Platform" .. i, Vector3.new(10, 1.5, 8),
		Vector3.new(pl.x, pl.y, 0), Color3.fromRGB(120, 80, 50), Enum.Material.Wood)
end

-- Gems (spinning collectibles look)
for i, pl in ipairs(platforms) do
	local gem = part(folder, "Gem" .. i, Vector3.new(2, 3, 2),
		Vector3.new(pl.x, pl.y + 3, 0), Color3.fromRGB(80, 220, 255), Enum.Material.Neon)
	gem.Shape = Enum.PartType.Block
end

-- Hero character (blocky)
local hero = Instance.new("Model")
hero.Name = "Hero"
local heroParts = {
	{"Torso", Vector3.new(3, 4, 1.6), Vector3.new(0, 5, 0), Color3.fromRGB(230, 50, 50), Enum.Material.SmoothPlastic},
	{"Head", Vector3.new(2, 2, 2), Vector3.new(0, 8, 0), Color3.fromRGB(245, 205, 140), Enum.Material.SmoothPlastic},
	{"Hat", Vector3.new(2.4, 0.6, 2.4), Vector3.new(0, 9.3, 0), Color3.fromRGB(50, 120, 240), Enum.Material.SmoothPlastic},
	{"ArmL", Vector3.new(1, 3.4, 1), Vector3.new(-2, 5, 0), Color3.fromRGB(245, 205, 140), Enum.Material.SmoothPlastic},
	{"ArmR", Vector3.new(1, 3.4, 1), Vector3.new(2, 5, 0), Color3.fromRGB(245, 205, 140), Enum.Material.SmoothPlastic},
	{"LegL", Vector3.new(1.2, 3, 1.2), Vector3.new(-0.8, 1.5, 0), Color3.fromRGB(60, 90, 200), Enum.Material.SmoothPlastic},
	{"LegR", Vector3.new(1.2, 3, 1.2), Vector3.new(0.8, 1.5, 0), Color3.fromRGB(60, 90, 200), Enum.Material.SmoothPlastic},
}
for _, d in ipairs(heroParts) do
	part(hero, d[1], d[2], d[3], d[4], d[5])
end
hero.Parent = folder
-- Move hero to start platform area
hero:PivotTo(CFrame.new(-70, 2, 5))

-- Boss (giant blocky)
local boss = Instance.new("Model")
boss.Name = "Boss"
local bossParts = {
	{"Torso", Vector3.new(14, 16, 7), Vector3.new(0, 14, 0), Color3.fromRGB(60, 60, 70), Enum.Material.SmoothPlastic},
	{"Head", Vector3.new(9, 9, 9), Vector3.new(0, 26.5, 0), Color3.fromRGB(255, 90, 20), Enum.Material.Neon},
	{"ArmL", Vector3.new(5, 14, 5), Vector3.new(-10, 14, 0), Color3.fromRGB(60, 60, 70), Enum.Material.SmoothPlastic},
	{"ArmR", Vector3.new(5, 14, 5), Vector3.new(10, 14, 0), Color3.fromRGB(60, 60, 70), Enum.Material.SmoothPlastic},
	{"LegL", Vector3.new(5, 6, 5), Vector3.new(-3.5, 3, 0), Color3.fromRGB(40, 40, 50), Enum.Material.SmoothPlastic},
	{"LegR", Vector3.new(5, 6, 5), Vector3.new(3.5, 3, 0), Color3.fromRGB(40, 40, 50), Enum.Material.SmoothPlastic},
	{"EyeL", Vector3.new(1.6, 1.6, 0.5), Vector3.new(-2, 27, 4.6), Color3.fromRGB(255, 255, 255), Enum.Material.Neon},
	{"EyeR", Vector3.new(1.6, 1.6, 0.5), Vector3.new(2, 27, 4.6), Color3.fromRGB(255, 255, 255), Enum.Material.Neon},
}
for _, d in ipairs(bossParts) do
	part(boss, d[1], d[2], d[3], d[4], d[5])
end
boss.Parent = folder
boss:PivotTo(CFrame.new(34, 2, -8))

-- Trees
for i, x in ipairs({-95, -20, 15, 85}) do
	part(folder, "Trunk" .. i, Vector3.new(1.5, 5, 1.5), Vector3.new(x, 2.5, 12),
		Color3.fromRGB(110, 70, 40), Enum.Material.Wood)
	local top = part(folder, "Leaf" .. i, Vector3.new(6, 6, 6), Vector3.new(x, 8, 12),
		Color3.fromRGB(50, 160, 70), Enum.Material.Grass)
	top.Shape = Enum.PartType.Ball
end

-- Sun / sky light
Lighting.ClockTime = 13
Lighting.Brightness = 2
Lighting.Ambient = Color3.fromRGB(150, 170, 200)

-- Spawn location near the hero start
local spawn = Instance.new("SpawnLocation")
spawn.Name = "SpawnLocation"
spawn.Size = Vector3.new(10, 1, 10)
spawn.Position = Vector3.new(-70, 1, 5)
spawn.Anchored = true
spawn.Color = Color3.fromRGB(80, 80, 80)
spawn.Material = Enum.Material.Concrete
spawn.Parent = folder

-- Highlight the hero so you can find him fast
local hl = Instance.new("Highlight")
hl.FillColor = Color3.fromRGB(255, 220, 80)
hl.OutlineColor = Color3.fromRGB(255, 255, 255)
hl.FillTransparency = 0.7
hl.Parent = hero

print("Blocky Hero map built! Press Play.")
