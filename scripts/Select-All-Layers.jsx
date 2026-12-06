// Select all layers in active composition
(function(){var c=app.project.activeItem;if(!(c instanceof CompItem)){alert("Open a composition first.");return;}var ls=c.selectedLayers;app.beginUndoGroup("Select-All-Layers");try{for(var i=1;i<=c.numLayers;i++)c.layer(i).selected=true;}catch(e){alert(e.toString());}finally{app.endUndoGroup();}})();
