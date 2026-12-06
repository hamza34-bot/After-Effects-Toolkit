// Add a prefix to selected layer names
(function(){var c=app.project.activeItem;if(!(c instanceof CompItem)){alert("Open a composition first.");return;}var ls=c.selectedLayers;app.beginUndoGroup("Prefix-Selected-Layers");try{var s=prompt("Prefix", "AE_"); if(s===null)return; for(var i=0;i<ls.length;i++)ls[i].name=s+ls[i].name;}catch(e){alert(e.toString());}finally{app.endUndoGroup();}})();
