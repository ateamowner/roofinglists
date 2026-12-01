import type { City, Service } from "@/config/site";

const copy: Record<string, string> = {
  "dayton-oh:roof-repair":
    "Dayton repairs often start on older asphalt, a missing tab, a failed step flashing, or an ice-dam leak at a gutter line on a bungalow or two-story. Historic blocks can still carry slate or tile; those are not a three-tab patch. Tight lots and street trees change staging. We do not publish a Dayton-only price.",
  "dayton-oh:roof-replacement":
    "A Dayton reroof has to name the covering you already have: common asphalt on mid-century streets, slate or tile leftovers in Oregon District and St. Anne’s Hill, and decks that have seen decades of Miami Valley ice. Tear-off vs overlay belongs in the written scope. National ranges are the only dollars on this page.",
  "dayton-oh:storm-damage":
    "After a Miami Valley wind or ice event, Dayton owners usually need photos of lifted shingles, broken slate, and wet attic spots before anyone talks replacement. Older city housing hides leaks behind plaster. Document first. RoofingLists is a directory, not the crew on your roof.",
  "dayton-oh:roof-inspection":
    "A Dayton inspection should walk asphalt vs slate, flashing at chimneys common on older stock, and attic moisture after ice-dam season. Street-tree shade and alley access are notes, not prices. Ask for what they saw in writing.",

  "kettering-oh:roof-repair":
    "Kettering repairs are often ice-dam leaks on 1950s–70s ranches: a long low-pitch asphalt plane, a clogged gutter, and melt that backs under the first few courses. Split-levels add a second flashing line. This is a different leak than a Dayton Victorian valley.",
  "kettering-oh:roof-replacement":
    "A Kettering replacement is frequently one large asphalt rectangle on a ranch, plus a smaller split-level face. Mature maples drop debris that shortens shingle life. Ask whether the deck can take another overlay or needs tear-off. We will not invent a Kettering survey price.",
  "kettering-oh:storm-damage":
    "Wind along the parkway streets lifts tabs on those long ranch planes. Ice after a freeze–thaw week sits instead of shedding. Say what you heard (a bang, a leak in a bedroom ceiling) on the form so the callback is not a guess.",
  "kettering-oh:roof-inspection":
    "Walk the south ranch plane and the lower-pitch valleys where ice dams form. Leaf-out hides some damage that was obvious in February. A Kettering inspection is about remaining shingle life and ventilation, not a star rating we invented.",

  "beavercreek-oh:roof-repair":
    "Beavercreek repairs are more often architectural-shingle flashing and wind lift than historic slate. Wider lots help staging; HOA rules can still limit visible patches. Open lots catch more wind than a tree-lined Dayton street.",
  "beavercreek-oh:roof-replacement":
    "Later Beavercreek subdivisions usually mean younger architectural shingles and fewer slate leftovers than Dayton’s core. A replacement still has to name tear-off, underlayment, and any HOA color rule. Wider lots do not create a local price list.",
  "beavercreek-oh:storm-damage":
    "East-side open lots see wind that a Dayton alley does not. After a Miami Valley storm, look for creased architectural tabs and granule piles in gutters, then decide repair vs replacement from photos, not a county average we made up.",
  "beavercreek-oh:roof-inspection":
    "A Beavercreek roof inspection is a written walk of the covering, flashing, vents, and attic on a specific Beavercreek house, usually a 1960s–2000s architectural-shingle colonial or two-story east of Dayton near Wright-Patterson Air Force Base. Ask them to note granule loss, ridge-vent condition, and any HOA-visible planes. Age still varies street to street. This URL is only for Beavercreek, Ohio roof inspections.",

  "centerville-oh:roof-repair":
    "Centerville repairs split between a historic downtown pitch, sometimes slate, and multi-facet colonials in Washington Township. More valleys mean more flashing. A leak in a north valley after ice is a common call.",
  "centerville-oh:roof-replacement":
    "A four-plane Centerville colonial is a different reroof than a Huber ranch. The written scope should say which planes come off, how ice-season flashing is rebuilt, and whether any downtown slate stays. No invented Centerville dollar figure.",
  "centerville-oh:storm-damage":
    "Complex roofs collect wind-driven rain in valleys that a simple gable does not have. After a storm, photograph each facet. Ice in a north valley is not the same claim as a missing tab on a Kettering ranch.",
  "centerville-oh:roof-inspection":
    "Count the planes, check the valleys, and look at any older downtown covering separately from a 1980s colonial. A historic-core slate roof is a specialist walk, not a drive-by asphalt glance.",

  "huber-heights-oh:roof-repair":
    "Huber Heights brick ranches leak where low-pitch asphalt lets ice sit and melt back under the first courses. Simple footprints help; pitch works against you. A flashing patch here is not a Dayton slate job.",
  "huber-heights-oh:roof-replacement":
    "A Huber reroof is often one low-pitch asphalt field on a brick ranch. Ask about deck soundness, ice-and-water at eaves, and whether snow will sit. We will not invent a Huber-only dollar figure to fill this page.",
  "huber-heights-oh:storm-damage":
    "Low pitch means wind can lift a long run of tabs and ice can pond. After a Miami Valley event, walk the eaves and the ridge. Standing melt is a Huber story more than a steep Miamisburg hillside story.",
  "huber-heights-oh:roof-inspection":
    "Look at eave ice-dam history, remaining asphalt life, and whether the low pitch has already had an overlay. Simpler geometry than Centerville, the question is usually the deck, not the number of valleys.",

  "fairborn-oh:roof-repair":
    "Fairborn repairs mix older downtown flashing with later subdivision shingles near the base. Roof age jumps block to block. A leak on a 1940s pitch is not the same visit as a 1990s architectural tab.",
  "fairborn-oh:roof-replacement":
    "Some Fairborn roofs need replacement before another ice season; others were already swapped after a prior storm. Ask when the covering last changed. We confirm that from the house, not a map guess, and we do not publish a Fairborn price.",
  "fairborn-oh:storm-damage":
    "Wind off more open corridors near Wright-Patterson and ice on older flashing are the usual pair. Document lifted tabs and wet spots. Military-adjacent housing may have a different replacement history than downtown.",
  "fairborn-oh:roof-inspection":
    "Start with age and flashing, then decide if another winter is honest. Shade here is less about downtown street trees and more about neighboring two-stories and additions.",

  "miamisburg-oh:roof-repair":
    "Miamisburg hillside two-stories and downtown leftovers mean steeper pitches, tighter staging, and the occasional slate patch. A freeze changes how a crew reaches the north slope. River-adjacent is not a premium we invented, it is an access note.",
  "miamisburg-oh:roof-replacement":
    "Steeper Miamisburg roofs shed snow better than a Huber ranch but cost more in staging. Name asphalt vs slate, hillside access, and which planes come off. National published ranges are the only dollars here.",
  "miamisburg-oh:storm-damage":
    "North slopes hold ice; wind along the river corridor can lift tabs on a west plane that looked fine from the street. Photograph from the downhill side. Access in a freeze is part of the story.",
  "miamisburg-oh:roof-inspection":
    "Walk the steep planes, the downtown covering if you are on an older street, and the attic after ice season. A bluff lot can hide a north face the street view never shows.",

  "xenia-oh:roof-repair":
    "Xenia repairs have to ask whether the roof is a post-storm rebuild or unrestored older asphalt. Wind history is a reason to inspect, not a reason to publish a Xenia price. Open lots see different lift than a tree-lined Dayton street.",
  "xenia-oh:roof-replacement":
    "If a Xenia roof was replaced after historic wind events, a new reroof may be years away, or the unrestored neighbor may be due now. Ask for the last replacement year. We will not invent a Greene County survey number.",
  "xenia-oh:storm-damage":
    "Open-lot wind plus ice is the Xenia pair. After a Miami Valley storm, look for creased tabs and any repeat of damage on a roof that has already been through high wind. Photos first, then repair vs replacement.",
  "xenia-oh:roof-inspection":
    "Replacement history is the first question. A newer post-storm deck is a different walk than aging asphalt on an older in-town street. We do not invent a local inspection fee.",

  "vandalia-oh:roof-repair":
    "Vandalia ranches and tri-levels near the airport corridor leak like other low-pitch asphalt: ice at the eaves, wind along a simpler plane. Street pattern differs from Huber Heights; the geometry is still closer to Huber than to downtown Dayton slate.",
  "vandalia-oh:roof-replacement":
    "A Vandalia reroof is usually ranch or tri-level asphalt. Airport-adjacent wind is a design note, not an airport surcharge we made up. Ask about overlay vs tear-off and ice-and-water at the eaves.",
  "vandalia-oh:storm-damage":
    "Wind off the airport corridor and ice on low-pitch planes are the usual pair. Photograph the long runs. This is not a hillside Miamisburg staging problem and not a historic-slate problem.",
  "vandalia-oh:roof-inspection":
    "Check remaining shingle life, eave ice-dam marks, and whether a prior overlay is already on the deck. Simpler geometry than Centerville colonials.",

  "springfield-oh:roof-repair":
    "Springfield’s older brick and two-story stock, plus aging asphalt and some slate, makes material the first filter. A flashing leak on a brick chimney is a Clark County regular. We do not invent a Springfield repair price.",
  "springfield-oh:roof-replacement":
    "Aging asphalt is common; slate on older streets is not a standard tear-off. A written replacement should say what covering comes off and what the deck can take. National Angi ranges are the only dollars on this URL.",
  "springfield-oh:storm-damage":
    "Ice storms are a regular Miami Valley and Clark County story. After wind or ice, photograph lifted tabs, broken slate, and interior stains. Roof condition is the gate, not a slogan.",
  "springfield-oh:roof-inspection":
    "Separate asphalt streets from any slate leftovers. Older industrial-era housing has seen decades of ice seasons, the inspection should say so in writing, without a fake star rating.",

  "tipp-city-oh:roof-repair":
    "Tipp City repairs split between canal-era downtown two-stories, older flashing, sometimes aged covering, and later Miami County subdivision asphalt. Ice hits downtown eaves differently than an open I-75-corridor ranch.",
  "tipp-city-oh:roof-replacement":
    "A Main Street two-story is a different reroof than a 1990s Tipp subdivision ranch. Name the covering, the planes, and access on a compact downtown lot. We do not publish a Tipp-only price.",
  "tipp-city-oh:storm-damage":
    "Open subdivision lots catch more wind-driven snow than a tree-lined Dayton street; downtown ice sits on older flashing. After a storm, say which part of Tipp you are in so the callback matches the roof, not the zip alone.",
  "tipp-city-oh:roof-inspection":
    "Downtown Tipp lots can fight tighter setbacks and older planes; later subdivision roofs are often simpler rectangles. Walk both the covering and the ice-season attic, not a brand ranking we invented for Miami County.",

  "oakwood-oh:roof-repair":
    "Oakwood repairs often start on early 20th-century stock, failed step flashing, a cracked slate, or an ice-dam leak under Far Hills shade. A three-tab patch does not belong on leftover slate. Tight inner-ring lots change staging. We do not publish an Oakwood-only price.",
  "oakwood-oh:roof-replacement":
    "An Oakwood reroof has to name asphalt vs slate before anyone talks tear-off. Schantz and Far Hills houses are not Kettering ranch rectangles. Ask which planes come off and whether the deck can take another overlay. National ranges are the only dollars here.",
  "oakwood-oh:storm-damage":
    "After a Miami Valley ice or wind event, Oakwood owners usually need photos of lifted tabs, broken slate, and wet attic spots on those older two-stories. Street-tree shade hides damage a drive-by misses. Document first. RoofingLists is a directory, not the crew.",
  "oakwood-oh:roof-inspection":
    "An Oakwood inspection should walk asphalt vs slate, chimney flashing common on Tudor and foursquare stock, and attic moisture after ice-dam season. Shade and alley access are notes, not a star rating we invented.",

  "west-carrollton-oh:roof-repair":
    "West Carrollton repairs split between river mill-town flashing and later Dixie-corridor ranch asphalt. Ice backs under low-pitch eaves the way it does on Huber ranches; older two-stories leak at step flashing. This is not an Oakwood slate patch.",
  "west-carrollton-oh:roof-replacement":
    "A West Carrollton replacement is often aging three-tab on a ranch or a tighter river-street two-story. Name tear-off vs overlay and ice-and-water at the eaves. I-75 access is a staging note, not a local surcharge we made up.",
  "west-carrollton-oh:storm-damage":
    "Open I-75-corridor lots catch more wind than a tree-lined Oakwood street; river-adjacent ice sits on older flashing. After a storm, say whether you are on a Dixie ranch or a mill-town two-story so the callback matches the roof.",
  "west-carrollton-oh:roof-inspection":
    "Walk remaining asphalt life, eave ice-dam marks, and whether a prior overlay is already on a low-pitch ranch. Downtown leftovers need a separate look from a later split-level. We do not invent a West Carrollton inspection fee.",

  "trotwood-oh:roof-repair":
    "Trotwood repairs are usually asphalt, a missing tab, clogged gutter, or ice-dam leak on a post-war plane along Salem or State Route 49. Historic slate is uncommon. Wider lots help staging; pitch and ventilation still decide the leak.",
  "trotwood-oh:roof-replacement":
    "A Trotwood reroof is often one asphalt field on a post-war or later house. Ask about deck soundness and ice-and-water at eaves. We will not invent a Trotwood survey price or treat this like an Oregon District slate tear-off.",
  "trotwood-oh:storm-damage":
    "West-side open lots see wind-driven ice that a Dayton alley does not. After a Miami Valley storm, photograph lifted tabs and granule in gutters. A Trotwood ranch lift is closer to Huber geometry than to downtown Dayton slate.",
  "trotwood-oh:roof-inspection":
    "Look at remaining shingle life, eave ice history, and ventilation on those longer west-side planes. Shade is less about Far Hills maples and more about open lots and neighboring additions.",

  "englewood-oh:roof-repair":
    "Englewood repairs mix later subdivision flashing with aging asphalt on the National Road core. A leak on a 1990s colonial valley is not the same visit as an older US-40 pitch. Ice still sits on lower-pitch ranches after a freeze.",
  "englewood-oh:roof-replacement":
    "Later Englewood streets usually mean architectural shingles and fewer slate leftovers than Dayton’s core. A written scope should still name tear-off, underlayment, and which planes come off. I-70 proximity is not a price list.",
  "englewood-oh:storm-damage":
    "I-70-corridor wind on open subdivision lots lifts architectural tabs that a tree-lined Dayton street may hold. After ice, check north valleys on colonials and eaves on ranches. Photos first, no invented Englewood dollar figure.",
  "englewood-oh:roof-inspection":
    "Separate the National Road core from later I-70-edge colonials. Walk ridge vents, remaining granule, and ice-season attic moisture. We do not invent a local inspection score.",

  "riverside-oh:roof-repair":
    "Riverside repairs sit on east-Dayton asphalt and military-adjacent housing along Woodman. Roof age jumps near Wright-Patterson. A leak on an older east-side pitch is not a Beavercreek HOA flashing call.",
  "riverside-oh:roof-replacement":
    "A Riverside reroof has to ask when the covering last changed, some base-adjacent streets were already swapped; older east-Dayton stock may be due. We confirm that from the house, not a map, and we do not publish a Riverside price.",
  "riverside-oh:storm-damage":
    "Wind off more open base-adjacent corridors plus ice on older east-side flashing are the usual pair. Document lifted tabs and wet attic spots. Replacement history near Wright-Patterson is a first question, not a slogan.",
  "riverside-oh:roof-inspection":
    "Start with age and flashing, then decide if another ice season is honest. Riverside is tighter than Beavercreek and newer on average than Fairborn’s downtown, the walk still has to say what covering is on the deck.",

  "moraine-oh:roof-repair":
    "Moraine repairs are often aging asphalt on plant-era gables along the I-75 corridor, failed flashing, a missing tab, or ice at the eaves. This is not an Oakwood slate job and not a Springboro HOA patch.",
  "moraine-oh:roof-replacement":
    "A Moraine replacement is usually simple asphalt geometry on industrial-adjacent housing. Ask about deck soundness and ice-and-water at eaves. Tight plant-era lots change staging. National Angi ranges are the only dollars on this URL.",
  "moraine-oh:storm-damage":
    "I-75-corridor wind lifts tabs on those simpler gables; ice still sits on older flashing. After a Miami Valley event, photograph the street plane and the attic. Access is a note, not a surcharge we invented.",
  "moraine-oh:roof-inspection":
    "Walk remaining asphalt life, eave ice-dam marks, and whether a prior overlay already sits on a plant-era deck. Geometry is simpler than Centerville; the question is the covering, not the number of valleys. This page is for Moraine addresses along the I-75 corridor.",

  "bellbrook-oh:roof-repair":
    "Bellbrook repairs split between a historic Main Street pitch, older flashing, sometimes aged covering, and later Sugarcreek-edge architectural shingles. A north-valley ice leak downtown is not a later colonial flashing call.",
  "bellbrook-oh:roof-replacement":
    "A Bellbrook downtown two-story is a different reroof than a later township-edge colonial. Name the covering, the planes, and access on a compact Main Street lot. We do not publish a Bellbrook-only price.",
  "bellbrook-oh:storm-damage":
    "Older downtown roofs hold ice in north valleys; later open lots catch more wind than the tree-lined core. After a storm, say which part of Bellbrook you are in so the callback matches the roof, not the ZIP alone.",
  "bellbrook-oh:roof-inspection":
    "Count the planes downtown separately from a later Sugarcreek-edge colonial. Walk flashing, remaining shingle life, and the ice-season attic. We do not invent a Greene County inspection fee.",

  "springboro-oh:roof-repair":
    "Springboro repairs are more often architectural-shingle flashing on 1990s–2010s subdivisions than historic slate. The downtown core still has aging asphalt and tighter access. HOA-visible patches come up more than they do in Dayton.",
  "springboro-oh:roof-replacement":
    "A Springboro HOA colonial is a different written scope than a downtown two-story. Later roofs still need tear-off vs overlay named. Wider Warren County lots do not create a local price list. National ranges are the only dollars here.",
  "springboro-oh:storm-damage":
    "Open subdivision lots take wind that a tree-lined Dayton street may not; downtown ice still sits on older flashing. After a Miami Valley storm, photograph each facet on a multi-plane colonial. Document first.",
  "springboro-oh:roof-inspection":
    "Check HOA-visible planes, ridge vents, and remaining granule on later architectural shingles. Downtown Springboro is a tighter, older walk. We do not invent a star rating for Warren County.",

  "troy-oh:roof-repair":
    "Troy repairs around the public square often start on brick-chimney flashing or aging asphalt on a two-story. Later I-75-edge ranches leak at low-pitch eaves after ice. Material is the first filter, we do not invent a Troy repair price.",
  "troy-oh:roof-replacement":
    "A county-seat downtown reroof is not a Tipp subdivision ranch overlay. Name asphalt vs any older covering, which planes come off, and access on a compact square-adjacent lot. National Angi ranges are the only dollars on this page.",
  "troy-oh:storm-damage":
    "Ice on downtown eaves and wind on open north-edge lots are the Troy pair. After a storm, photograph lifted tabs, chimney flashing, and interior stains. Roof condition is the gate, not a Miami County slogan.",
  "troy-oh:roof-inspection":
    "Separate square-adjacent two-stories from later edge ranches. Older brick stock has seen decades of ice seasons, the inspection should say so in writing, without a fake rating.",

  "clayton-oh:roof-repair":
    "Clayton repairs mix later ranch asphalt with older rural-edge covering northwest of Dayton. Ice backs under low-pitch eaves; wind on open Randolph Township leftovers lifts tabs a Trotwood grid may hold. Not an Englewood HOA flashing job.",
  "clayton-oh:roof-replacement":
    "A Clayton reroof is usually asphalt on a later house or an older rural-edge plane. Ask about deck soundness and ice-and-water at the eaves. Open lots help staging. We will not invent a Clayton-only dollar figure.",
  "clayton-oh:storm-damage":
    "Northwest open lots take wind-driven snow. After a Miami Valley event, walk the eaves and the ridge on those simpler planes. This is not a hillside Miamisburg staging problem and not a historic-slate problem.",
  "clayton-oh:roof-inspection":
    "Look at remaining shingle life, eave ice-dam marks, and whether a farmhouse leftover still has an older covering next to a later ranch. We do not invent a local inspection fee.",

  "brookville-oh:roof-repair":
    "Brookville repairs split between a compact downtown pitch, older flashing, and later west-edge ranch asphalt along the US-35 / I-70 side. Ice hits downtown eaves differently than an open-edge plane.",
  "brookville-oh:roof-replacement":
    "A Brookville downtown two-story is a different reroof than a later west-edge ranch. Name the covering and the planes. Rural-adjacent access is a note, not a Brookville surcharge we made up.",
  "brookville-oh:storm-damage":
    "West-side open lots catch wind; downtown ice sits on older flashing. After a storm, say whether you are in the core or on a later edge so the callback matches the roof. Photos first.",
  "brookville-oh:roof-inspection":
    "Walk downtown covering separately from a later ranch rectangle. Remaining asphalt life and ice-season attic moisture matter more than a brand ranking we invented for west Montgomery County.",

  "germantown-oh:roof-repair":
    "Germantown village-core repairs often start at brick-chimney flashing or aging asphalt on a two-story. Later edges leak like other low-pitch asphalt after ice. A three-tab patch is the wrong answer if the covering is older leftover material.",
  "germantown-oh:roof-replacement":
    "A Germantown brick two-story is a different reroof than a West Carrollton Dixie ranch. The written scope should say what covering comes off and what the deck can take. National published ranges are the only dollars here.",
  "germantown-oh:storm-damage":
    "Ice on brick-chimney flashing is a village-core story; later open edges take more wind. After a Miami Valley storm, photograph the chimney, the north plane, and interior stains. Document first.",
  "germantown-oh:roof-inspection":
    "Separate historic village stock from later edges. Older German-village housing has seen decades of ice seasons, ask for findings in writing. We do not invent a Germantown inspection score.",

  "franklin-oh:roof-repair":
    "Franklin mill-town repairs start on older river-street flashing or aging asphalt downtown. Later I-75-edge houses leak at eaves after ice. This is not a Springboro HOA architectural-shingle call.",
  "franklin-oh:roof-replacement":
    "A Franklin downtown two-story is a different reroof than a Springboro subdivision colonial. Name asphalt vs older covering, which planes come off, and river-lot access. We do not publish a Franklin-only price.",
  "franklin-oh:storm-damage":
    "River-adjacent ice and I-75-corridor wind are the Franklin pair. North planes on older downtown roofs hold freeze–thaw. After a storm, photograph each facet. Access in a freeze is part of the story, not a surcharge.",
  "franklin-oh:roof-inspection":
    "Walk the mill-town covering separately from later edge architectural shingles. Ice-season attic moisture and chimney flashing on older stock come first. We do not invent a Warren County rating.",

  "columbus-oh:roof-repair":
    "Columbus repairs often start on older asphalt, a missing tab, failed step flashing, or an ice-dam leak at a gutter line on a Clintonville bungalow or German Village two-story. Historic blocks can still carry slate or tile; those are not a three-tab patch. Tight lots and street trees change staging. AEP Ohio on the bill is not a Columbus repair price. We do not publish a Franklin County dollar figure.",
  "columbus-oh:roof-replacement":
    "A Columbus reroof has to name the covering you already have: common asphalt on mid-century streets, slate or mixed leftovers in German Village and older Clintonville, and decks that have seen decades of Central Ohio freeze–thaw. Tear-off vs overlay belongs in the written scope. Newer suburban edges are a different geometry. National ranges are the only dollars on this page.",
  "columbus-oh:storm-damage":
    "After a Central Ohio wind or ice event, Columbus owners usually need photos of lifted shingles, broken slate, and wet attic spots before anyone talks replacement. Older city housing hides leaks behind plaster. Street-tree shade in Clintonville hides damage a drive-by misses. Document first. RoofingLists is a directory, not the crew on your roof.",
  "columbus-oh:roof-inspection":
    "A Columbus inspection should walk asphalt vs slate, flashing at chimneys common on older German Village and Clintonville stock, and attic moisture after freeze–thaw season. Street-tree shade and alley access are notes, not prices. Ask for what they saw in writing. We do not invent a Franklin County inspection fee.",

  "dublin-oh:roof-repair":
    "Dublin repairs are more often architectural-shingle flashing and ice at the eaves on later northwest-suburb planes than historic slate. A leak on a Muirfield colonial or Bridge Park-adjacent roof is not a German Village valley patch. AEP Ohio on the bill is not a Dublin repair price. We do not publish a Franklin County dollar figure.",
  "dublin-oh:roof-replacement":
    "A Dublin reroof is frequently later architectural shingle on a 1980s–2010s colonial or Muirfield-area two-story, not a German Village slate leftover. Historic Dublin river-street pitches are a tighter, older walk. Name tear-off vs overlay and any HOA color rule. National ranges are the only dollars on this page.",
  "dublin-oh:storm-damage":
    "After a Central Ohio wind or ice event, Dublin owners usually need photos of lifted architectural tabs and wet attic spots. Open northwest lots and I-270 office-park edges catch more wind than Clintonville shade. Document first. RoofingLists is a directory, not the crew on your roof.",
  "dublin-oh:roof-inspection":
    "A Dublin inspection should walk later architectural shingles, ridge vents, and ice-season attic moisture, plus any HOA-visible Muirfield or Bridge Park-adjacent plane. This is not a German Village slate walk. Ask for what they saw in writing. We do not invent a Franklin County inspection fee.",

  "hilliard-oh:roof-repair":
    "Hilliard leak calls usually sit on later subdivision asphalt, a failed valley flashing or ice backing under the first courses on a Cemetery Road-adjacent colonial, not a German Village slate patch. Old Hilliard pitches still have older flashing. AEP Ohio on the bill is not a Hilliard repair price. We do not publish a Franklin County dollar figure.",
  "hilliard-oh:roof-replacement":
    "A Hilliard reroof is usually 1990s–2010s architectural shingle on a wider I-270-edge lot, not a Clintonville mixed leftover. Old Hilliard off Cemetery Road is a tighter, older walk. Name tear-off vs overlay in the written scope. National ranges are the only dollars on this page.",
  "hilliard-oh:storm-damage":
    "After a Central Ohio ice or wind week, Hilliard owners need photos of lifted tabs and wet attic spots on those later planes. Cemetery Road and I-270-edge lots take more wind than a tree-lined German Village alley. Old Hilliard ice sits on older flashing. Document first. RoofingLists is a directory, not the crew on your roof.",
  "hilliard-oh:roof-inspection":
    "A Hilliard inspection should separate Old Hilliard covering from a later subdivision rectangle west of I-270. Walk remaining granule, ridge vents, and ice-season attic moisture. This is not a German Village slate walk. Ask for findings in writing. We do not invent a Franklin County inspection fee.",

  "worthington-oh:roof-repair":
    "Worthington leak calls split between Old Worthington / High Street historic-core flashing, older pitches, tighter village lots, and later subdivision asphalt north of SR-161. Ice backing under the first courses on an Olentangy-edge colonial is not a German Village slate patch. AEP Ohio on the bill is not a Worthington repair price. We do not publish a Franklin County dollar figure.",
  "worthington-oh:roof-replacement":
    "A Worthington reroof has to name which street you are on: High Street village-core covering that may be aging asphalt on a tighter historic pitch, or a later I-270 / SR-161 subdivision rectangle. This is not a German Village mixed leftover. Name tear-off vs overlay in the written scope. National ranges are the only dollars on this page.",
  "worthington-oh:storm-damage":
    "After a Central Ohio ice or wind week, Worthington owners need photos of lifted tabs and wet attic spots. Open I-270 and SR-161-edge lots take more wind than a tree-lined German Village alley; Old Worthington ice still sits on older High Street flashing. Olentangy-edge shade can hide a north plane. Document first. RoofingLists is a directory, not the crew on your roof.",
  "worthington-oh:roof-inspection":
    "A Worthington inspection should separate Old Worthington / High Street covering from a later northern Franklin County subdivision plane off I-270 or SR-161. Walk remaining granule, ridge vents, and ice-season attic moisture. This is not a German Village slate walk. Ask for findings in writing. We do not invent a Franklin County inspection fee.",

  "upper-arlington-oh:roof-repair":
    "Upper Arlington leak calls usually sit on mid-century asphalt, a failed valley flashing or ice backing under the first courses on a Lane Avenue or Tremont Road colonial, not a German Village slate patch. Scioto / Riverside Drive-edge shade keeps north planes wet longer. AEP Ohio on the bill is not an Upper Arlington repair price. We do not publish a Franklin County dollar figure.",
  "upper-arlington-oh:roof-replacement":
    "An Upper Arlington reroof is usually mid-century or later architectural shingle on a tree-lined northwest Franklin County lot, not a German Village mixed leftover and not a later Muirfield I-270-edge rectangle. Name tear-off vs overlay and any Mallway- or Lane Avenue-visible plane in the written scope. National ranges are the only dollars on this page.",
  "upper-arlington-oh:storm-damage":
    "After a Central Ohio ice or wind week, Upper Arlington owners need photos of lifted tabs and wet attic spots. Scioto / Riverside Drive shade can hide a north plane; open northwest edges take more wind than a tree-lined German Village alley. Document first. RoofingLists is a directory, not the crew on your roof.",
  "upper-arlington-oh:roof-inspection":
    "An Upper Arlington inspection should walk mid-century asphalt life, ridge vents, and ice-season attic moisture on Lane Avenue, Tremont, and Mallway-adjacent planes, plus Scioto-edge shade notes. This is not a German Village slate walk and not a later Dublin subdivision rectangle. Ask for findings in writing. We do not invent a Franklin County inspection fee.",

  "westerville-oh:roof-repair":
    "Westerville leak calls split between Uptown / State Street historic-core flashing, older pitches on the northeast Franklin–Delaware edge, and later subdivision asphalt toward Delaware County. Ice backing under the first courses on a State Street two-story is not a German Village slate patch, not a Worthington High Street / Olentangy valley, and not an Upper Arlington Lane Avenue colonial. Westerville Electric on most bills (AEP Ohio on some edges, confirm on the bill) is not a Westerville repair price. We do not publish a Franklin County dollar figure.",
  "westerville-oh:roof-replacement":
    "A Westerville reroof has to name which street you are on: Uptown State Street covering that may be aging asphalt on a tighter historic pitch, or a later plane toward Delaware County. This is not a German Village mixed leftover, not a Dublin Muirfield / Bridge Park rectangle, and not an Upper Arlington Mallway-adjacent mid-century walk. Name tear-off vs overlay in the written scope. National ranges are the only dollars on this page.",
  "westerville-oh:storm-damage":
    "After a Central Ohio ice or wind week, Westerville owners need photos of lifted tabs and wet attic spots. Open lots toward Delaware County take more wind than a tree-lined German Village alley; Uptown ice still sits on older State Street flashing. This is not a Worthington Olentangy-edge shade story and not a Scioto / Riverside Drive Upper Arlington plane. Document first. RoofingLists is a directory, not the crew on your roof.",
  "westerville-oh:roof-inspection":
    "A Westerville inspection should separate Uptown Westerville / State Street covering from a later subdivision plane toward Delaware County. Walk remaining granule, ridge vents, and ice-season attic moisture. This is not a German Village slate walk, not a Worthington High Street inspection, and not a Dublin Bridge Park rectangle. Ask for findings in writing. We do not invent a Franklin County inspection fee.",


  "gahanna-oh:roof-repair":
    "Gahanna leak calls split between Olde Gahanna / Mill Street flashing, older pitches on the east Franklin County side near Creekside, and later subdivision asphalt along the Hamilton Road corridor toward I-270. Ice backing under the first courses on a Mill Street two-story is not a German Village slate patch, not a Westerville Uptown / State Street valley, and not a Worthington High Street / Olentangy plane. AEP Ohio on the bill is not a Gahanna repair price. We do not publish a Franklin County dollar figure.",
  "gahanna-oh:roof-replacement":
    "A Gahanna reroof has to name which street you are on: Olde Gahanna / Mill Street covering that may be aging asphalt on a tighter historic pitch, or a later Hamilton Road / I-270-east rectangle. This is not a German Village mixed leftover, not a Westerville Delaware County-edge plane, not a Dublin Muirfield / Bridge Park rectangle, and not an Upper Arlington Mallway-adjacent mid-century walk. Name tear-off vs overlay in the written scope. National ranges are the only dollars on this page.",
  "gahanna-oh:storm-damage":
    "After a Central Ohio ice or wind week, Gahanna owners need photos of lifted tabs and wet attic spots. Open lots toward the I-270 east edge take more wind than a tree-lined German Village alley; Olde Gahanna / Creekside-adjacent ice still sits on older Mill Street flashing. This is not a Westerville Uptown / State Street shade story and not a Scioto / Riverside Drive Upper Arlington plane. Document first. RoofingLists is a directory, not the crew on your roof.",
  "gahanna-oh:roof-inspection":
    "A Gahanna inspection should separate Olde Gahanna / Mill Street covering from a later Hamilton Road / I-270-east subdivision plane. Walk remaining granule, ridge vents, and ice-season attic moisture. This is not a German Village slate walk, not a Westerville State Street inspection, and not a Dublin Bridge Park rectangle. Ask for findings in writing. We do not invent a Franklin County inspection fee.",

  "grove-city-oh:roof-repair":
    "Grove City leak calls split between Broadway Town Center flashing, older pitches near the historic downtown core, and later subdivision asphalt off Stringtown Road and the Beulah Park redevelopment toward I-71. Ice backing under the first courses on a Town Center two-story is not a German Village slate patch, not an Old Hilliard valley, and not an Olde Gahanna / Hamilton Road plane. AEP Ohio on the bill is not a Grove City repair price. We do not publish a Franklin County dollar figure.",
  "grove-city-oh:roof-replacement":
    "A Grove City reroof has to name which street you are on: Broadway Town Center covering that may be aging asphalt on an older ranch or two-story, or a later Stringtown Road / Hoover Road / Beulah Park rectangle. This is not a German Village mixed leftover, not a Hilliard Cemetery Road plane, not a Dublin Muirfield / Bridge Park rectangle, and not a Gahanna Mill Street walk. Name tear-off vs overlay in the written scope. National ranges are the only dollars on this page.",
  "grove-city-oh:storm-damage":
    "After a Central Ohio ice or wind week, Grove City owners need photos of lifted tabs and wet attic spots. Open later lots on the flat southwest edge and along I-71 take more wind than a tree-lined German Village alley; older Town Center shade still holds ice on Broadway-adjacent flashing. This is not an Upper Arlington Scioto / Riverside Drive plane and not a Gahanna Creekside shade story. Document first. RoofingLists is a directory, not the crew on your roof.",
  "grove-city-oh:roof-inspection":
    "A Grove City inspection should separate Broadway Town Center covering from a later Stringtown Road / Beulah Park subdivision plane. Walk remaining granule, ridge vents, and ice-season attic moisture. This is not a German Village slate walk, not an Old Hilliard inspection, and not a Dublin Bridge Park rectangle. Ask for findings in writing. We do not invent a Franklin County inspection fee.",

  "reynoldsburg-oh:roof-repair":
    "Reynoldsburg leak calls split between older Main Street / Olde Reynoldsburg flashing, mid-century ranches and small two-stories along the old National Road, and later subdivision asphalt off Brice Road and toward the Licking and Fairfield County edges. Ice backing under the first courses on a Main Street ranch is not a German Village slate patch, not an Olde Gahanna / Hamilton Road valley, and not a Grove City Town Center plane. AEP Ohio on the bill is not a Reynoldsburg repair price. We do not publish a Franklin County dollar figure.",
  "reynoldsburg-oh:roof-replacement":
    "A Reynoldsburg reroof has to name which street you are on: an older Main Street / Olde Reynoldsburg ranch or split-level that may be aging asphalt, or a later Brice Road / county-edge subdivision rectangle. This is not a German Village mixed leftover, not a Gahanna Mill Street walk, not a Westerville State Street pitch, and not a Grove City Stringtown Road plane. Name tear-off vs overlay in the written scope. National ranges are the only dollars on this page.",
  "reynoldsburg-oh:storm-damage":
    "After a Central Ohio ice or wind week, Reynoldsburg owners need photos of lifted tabs and wet attic spots. Open later lots toward the Licking and Fairfield County edges and along I-70 take more wind than a tree-lined German Village alley; older Huber Park and Main Street shade still holds ice on north-facing flashing. This is not a Gahanna Creekside shade story and not a Westerville Uptown plane. Document first. RoofingLists is a directory, not the crew on your roof.",
  "reynoldsburg-oh:roof-inspection":
    "A Reynoldsburg inspection should separate older Main Street / Olde Reynoldsburg covering from a later Brice Road or county-edge subdivision plane. Walk remaining granule, ridge vents, and ice-season attic moisture. This is not a German Village slate walk, not an Olde Gahanna inspection, and not a Grove City Broadway Town Center pitch. Ask for findings in writing. We do not invent a Franklin County inspection fee.",

  "pickerington-oh:roof-repair":
    "For roof repair in Pickerington, send the quote form on this page with a photo of the leak or damage, and expect a written repair quote that names the spot and the fix. Most Pickerington roof leaks start at the flashing, not the shingles. On older homes around Olde Pickerington Village and Refugee Road, check step flashing, chimney flashing, and the first few courses where ice backs up in winter. On newer Diley Road and Violet Township two-stories, a leak is more often a lifted shingle, a cracked pipe boot, or a valley. AEP Ohio or South Central Power on your bill does not set the price, and we do not publish a Pickerington-only dollar figure.",
  "pickerington-oh:roof-replacement":
    "For a roof replacement in Pickerington, send the quote form on this page and compare written quotes line by line. Replace a Pickerington roof when the shingles are curling, losing granules, or leaking in more than one spot. Many 1990s and 2000s homes off Diley Road and in Violet Township are reaching the end of their first asphalt roof, while some older Olde Pickerington Village houses already carry a second layer. Ask every roofer to write tear-off or overlay, underlayment, ventilation, and flashing into the scope so the quotes compare fairly. The only dollar figures on this page are national ranges.",
  "pickerington-oh:storm-damage":
    "If storms damaged your Pickerington roof, document it, call your insurer, and send the quote form on this page for a written inspection. After hail, high wind, or an ice storm in Pickerington, take photos first: lifted or missing shingles, dented gutters and vents, and wet spots in the attic. Open newer lots toward Violet Township and US-33 take the most wind, and shaded north sides around Olde Pickerington Village hold ice the longest. Do not sign a contract before your insurer has the claim. RoofingLists is a directory, not the crew on your roof.",
  "pickerington-oh:roof-inspection":
    "A good Pickerington roof inspection checks granule loss, ridge and attic vents, flashing, and attic moisture after ice season. Older Olde Pickerington Village roofs need a closer look at flashing and decking. Newer Diley Road and Violet Township roofs mostly need a check on ventilation and first-roof wear. Ask for photos and findings in writing. We do not invent a Fairfield County inspection fee.",


  "new-albany-oh:roof-repair":
    "For roof repair in New Albany, send the quote form on this page with a photo of the leak or damage, and expect a written repair quote that names the spot and the fix. Most New Albany roof leaks start at the flashing, not the shingles. On Village Center / Market Street–adjacent homes, check step flashing, chimney flashing, and the first few courses where ice backs up in winter. On later Morse Road, Beech Road, and Central College Road two-stories, a leak is more often a lifted shingle, a cracked pipe boot, or a valley. AEP Ohio on your bill does not set the price, and we do not publish a New Albany-only dollar figure.",
  "new-albany-oh:roof-replacement":
    "For a roof replacement in New Albany, send the quote form on this page and compare written quotes line by line. Replace a New Albany roof when the shingles are curling, losing granules, or leaking in more than one spot. Many 1990s and 2000s planned-community homes off Route 161, Morse Road, and Beech Road are reaching the end of their first architectural roof, while some Village Center–adjacent houses already carry a second layer. Ask every roofer to write tear-off or overlay, underlayment, ventilation, and flashing into the scope so the quotes compare fairly. The only dollar figures on this page are national ranges.",
  "new-albany-oh:storm-damage":
    "If storms damaged your New Albany roof, document it, call your insurer, and send the quote form on this page for a written inspection. After hail, high wind, or an ice storm in New Albany, take photos first: lifted or missing shingles, dented gutters and vents, and wet spots in the attic. Open newer lots toward Route 161 and the Licking County edge take the most wind, and shaded north sides near the Village Center hold ice the longest. Do not sign a contract before your insurer has the claim. RoofingLists is a directory, not the crew on your roof.",
  "new-albany-oh:roof-inspection":
    "A good New Albany roof inspection checks granule loss, ridge and attic vents, flashing, and attic moisture after ice season. Village Center–adjacent roofs need a closer look at flashing and decking. Later Morse Road, Beech Road, and Central College Road roofs mostly need a check on ventilation and first-roof wear. Ask for photos and findings in writing. We do not invent a Franklin or Licking County inspection fee.",

  "cincinnati-oh:roof-repair":
    "Cincinnati repairs often start on older asphalt, a missing tab, failed step flashing, or an ice-dam leak at a gutter line on a hillside Italianate or Over-the-Rhine two-story. Historic blocks can still carry slate or tile; those are not a three-tab patch. Tight hillside lots and street trees change staging. Duke Energy Ohio on the bill is not a Cincinnati repair price. We do not publish a Hamilton County dollar figure.",
  "cincinnati-oh:roof-replacement":
    "A Cincinnati reroof has to name the covering you already have: common asphalt on mid-century streets, slate or mixed leftovers on hillside Italianates and older Hyde Park blocks, and decks that have seen decades of Ohio River freeze–thaw. Tear-off vs overlay belongs in the written scope. Steeper hillside planes are a different staging problem than a later suburban ranch. National ranges are the only dollars on this page.",
  "cincinnati-oh:storm-damage":
    "After a Southwest Ohio wind or ice event, Cincinnati owners usually need photos of lifted shingles, broken slate, and wet attic spots before anyone talks replacement. Older hillside housing hides leaks behind plaster. Street-tree shade in Hyde Park and Over-the-Rhine hides damage a drive-by misses. North slopes hold ice; access in a freeze is part of the story. Document first. RoofingLists is a directory, not the crew on your roof.",
  "cincinnati-oh:roof-inspection":
    "A Cincinnati inspection should walk asphalt vs slate, flashing at chimneys common on older hillside and Over-the-Rhine stock, and attic moisture after freeze–thaw season. Hillside access and street-tree shade are notes, not prices. Ask for what they saw in writing. We do not invent a Hamilton County inspection fee.",

  "madison-wi:roof-repair":
    "Madison repairs often start on older asphalt, a missing tab, failed step flashing, or an ice-dam leak at a gutter line on a near-east / Willy Street bungalow or isthmus two-story. Historic leftover covering is not a three-tab patch. Tight isthmus lots and street trees change staging. MG&E on the bill is not a Madison repair price. We do not publish a Dane County dollar figure.",
  "madison-wi:roof-replacement":
    "A Madison reroof has to name the covering you already have: common asphalt on later west-side streets, mixed or aged leftovers on near-east and isthmus blocks, and decks that have seen decades of southern Wisconsin freeze–thaw. Tear-off vs overlay belongs in the written scope. A Fitchburg-edge subdivision plane is a different geometry than a Willy Street two-story. National ranges are the only dollars on this page.",
  "madison-wi:storm-damage":
    "After a southern Wisconsin wind or ice event, Madison owners usually need photos of lifted shingles, ice-dam stains, and wet attic spots before anyone talks replacement. Older near-east housing hides leaks behind plaster. Street-tree shade on Willy Street hides damage a drive-by misses. Open west-side lots catch more wind than the isthmus. Document first. RoofingLists is a directory, not the crew on your roof.",
  "madison-wi:roof-inspection":
    "A Madison inspection should walk remaining asphalt life, flashing at chimneys common on older near-east and isthmus stock, and attic moisture after ice-dam season. Isthmus access and street-tree shade are notes, not prices. This is not a later west-side ranch walk. Ask for what they saw in writing. We do not invent a Dane County inspection fee.",

  "syracuse-ny:roof-repair":
    "Syracuse repairs often start on older asphalt, a missing tab, failed step flashing, or an ice-dam leak at a gutter line on an Eastwood bungalow or Strathmore two-story. Historic leftover covering is not a three-tab patch. Tight older lots and street trees change staging. Lake-effect snow loads ice at eaves. National Grid on the bill is not a Syracuse repair price. We do not publish an Onondaga County dollar figure.",
  "syracuse-ny:roof-replacement":
    "A Syracuse reroof has to name the covering you already have: common asphalt on later suburban streets, mixed or aged leftovers on Eastwood and Strathmore blocks, and decks that have seen decades of lake-effect snow and freeze–thaw. Tear-off vs overlay belongs in the written scope. A later suburban plane is a different geometry than an Eastwood or Strathmore two-story. National ranges are the only dollars on this page.",
  "syracuse-ny:storm-damage":
    "After a Central New York wind, ice, or lake-effect snow event, Syracuse owners usually need photos of lifted shingles, ice-dam stains, and wet attic spots before anyone talks replacement. Older Eastwood and Strathmore housing hides leaks behind plaster. Street-tree shade hides damage a drive-by misses. Open later-suburban lots catch more wind than the older city blocks. Document first. RoofingLists is a directory, not the crew on your roof.",
  "syracuse-ny:roof-inspection":
    "A Syracuse inspection should walk remaining asphalt life, flashing at chimneys common on older Eastwood and Strathmore stock, and attic moisture after ice-dam and lake-effect season. Older-lot access and street-tree shade are notes, not prices. This is not a later suburban ranch walk. Ask for what they saw in writing. We do not invent an Onondaga County inspection fee.",
};

export function uniqueLocalCopy(city: City, service: Service): string {
  const key = `${city.slug}:${service.slug}`;
  const paragraph = copy[key];
  if (!paragraph) {
    throw new Error(`Missing unique local copy for ${key}`);
  }
  return paragraph;
}
