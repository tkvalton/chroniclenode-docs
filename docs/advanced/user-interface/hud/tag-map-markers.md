<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# TagMapMarkers

**Inherits:** [MiniMapMarkers](/advanced/user-interface/hud/mini-map-markers) < [Control](https://docs.godotengine.org/en/stable/classes/class_control.html)

The icon layer of the mini map scene (the node %TagMarkers). It is a MiniMapMarkers now: it draws the map marker list (every marker, not only the entities with an entity tag). The rule of the tags is kept by the markers of the entities (EntityMarkerSource): an entity or object with an entity tag that shows on the map gets the map icon of the tag (the tag with the highest priority). Kept under this name so scenes made with it work; a new scene can use MiniMapMarkers.

