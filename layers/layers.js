var wms_layers = [];


        var lyr_GoogleHybrid_0 = new ol.layer.Tile({
            'title': 'Google Hybrid',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '&nbsp;&middot; <a href="https://www.google.at/permissions/geoguidelines/attr-guide.html">Map data ©2015 Google</a>',
                url: 'https://mt1.google.com/vt/lyrs=y&x={x}&y={y}&z={z}'
            })
        });

        var lyr_GoogleRoad_1 = new ol.layer.Tile({
            'title': 'Google Road',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '&nbsp;&middot; <a href="https://www.google.at/permissions/geoguidelines/attr-guide.html">Map data ©2015 Google</a>',
                url: 'https://mt1.google.com/vt/lyrs=m&x={x}&y={y}&z={z}'
            })
        });

        var lyr_GoogleTerrain_2 = new ol.layer.Tile({
            'title': 'Google Terrain',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '&nbsp;&middot; <a href="https://www.google.at/permissions/geoguidelines/attr-guide.html">Map data ©2015 Google</a>',
                url: 'https://mt1.google.com/vt/lyrs=p&x={x}&y={y}&z={z}'
            })
        });
var format_HazarGanji_3 = new ol.format.GeoJSON();
var features_HazarGanji_3 = format_HazarGanji_3.readFeatures(json_HazarGanji_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_HazarGanji_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_HazarGanji_3.addFeatures(features_HazarGanji_3);
var lyr_HazarGanji_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_HazarGanji_3, 
                style: style_HazarGanji_3,
                popuplayertitle: 'Hazar Ganji',
                interactive: true,
                title: '<img src="styles/legend/HazarGanji_3.png" /> Hazar Ganji'
            });
var format_Sariab_4 = new ol.format.GeoJSON();
var features_Sariab_4 = format_Sariab_4.readFeatures(json_Sariab_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Sariab_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Sariab_4.addFeatures(features_Sariab_4);
var lyr_Sariab_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Sariab_4, 
                style: style_Sariab_4,
                popuplayertitle: 'Sariab',
                interactive: true,
                title: '<img src="styles/legend/Sariab_4.png" /> Sariab'
            });
var format_Brewary_5 = new ol.format.GeoJSON();
var features_Brewary_5 = format_Brewary_5.readFeatures(json_Brewary_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Brewary_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Brewary_5.addFeatures(features_Brewary_5);
var lyr_Brewary_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Brewary_5, 
                style: style_Brewary_5,
                popuplayertitle: 'Brewary',
                interactive: true,
                title: '<img src="styles/legend/Brewary_5.png" /> Brewary'
            });
var format_AyoubStadium_6 = new ol.format.GeoJSON();
var features_AyoubStadium_6 = format_AyoubStadium_6.readFeatures(json_AyoubStadium_6, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_AyoubStadium_6 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_AyoubStadium_6.addFeatures(features_AyoubStadium_6);
var lyr_AyoubStadium_6 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_AyoubStadium_6, 
                style: style_AyoubStadium_6,
                popuplayertitle: 'Ayoub Stadium',
                interactive: true,
                title: '<img src="styles/legend/AyoubStadium_6.png" /> Ayoub Stadium'
            });
var format_NawanKilli_7 = new ol.format.GeoJSON();
var features_NawanKilli_7 = format_NawanKilli_7.readFeatures(json_NawanKilli_7, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_NawanKilli_7 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_NawanKilli_7.addFeatures(features_NawanKilli_7);
var lyr_NawanKilli_7 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_NawanKilli_7, 
                style: style_NawanKilli_7,
                popuplayertitle: 'Nawan Killi',
                interactive: true,
                title: '<img src="styles/legend/NawanKilli_7.png" /> Nawan Killi'
            });
var format_SatelliteTown_8 = new ol.format.GeoJSON();
var features_SatelliteTown_8 = format_SatelliteTown_8.readFeatures(json_SatelliteTown_8, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_SatelliteTown_8 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_SatelliteTown_8.addFeatures(features_SatelliteTown_8);
var lyr_SatelliteTown_8 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_SatelliteTown_8, 
                style: style_SatelliteTown_8,
                popuplayertitle: 'Satellite Town',
                interactive: true,
                title: '<img src="styles/legend/SatelliteTown_8.png" /> Satellite Town'
            });
var format_Pashtoonabad_9 = new ol.format.GeoJSON();
var features_Pashtoonabad_9 = format_Pashtoonabad_9.readFeatures(json_Pashtoonabad_9, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Pashtoonabad_9 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Pashtoonabad_9.addFeatures(features_Pashtoonabad_9);
var lyr_Pashtoonabad_9 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Pashtoonabad_9, 
                style: style_Pashtoonabad_9,
                popuplayertitle: 'Pashtoonabad',
                interactive: true,
                title: '<img src="styles/legend/Pashtoonabad_9.png" /> Pashtoonabad'
            });
var format_Gawalmandi_10 = new ol.format.GeoJSON();
var features_Gawalmandi_10 = format_Gawalmandi_10.readFeatures(json_Gawalmandi_10, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Gawalmandi_10 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Gawalmandi_10.addFeatures(features_Gawalmandi_10);
var lyr_Gawalmandi_10 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Gawalmandi_10, 
                style: style_Gawalmandi_10,
                popuplayertitle: 'Gawalmandi',
                interactive: true,
                title: '<img src="styles/legend/Gawalmandi_10.png" /> Gawalmandi'
            });
var format_MaliBagh_11 = new ol.format.GeoJSON();
var features_MaliBagh_11 = format_MaliBagh_11.readFeatures(json_MaliBagh_11, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_MaliBagh_11 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_MaliBagh_11.addFeatures(features_MaliBagh_11);
var lyr_MaliBagh_11 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_MaliBagh_11, 
                style: style_MaliBagh_11,
                popuplayertitle: 'Mali Bagh',
                interactive: true,
                title: '<img src="styles/legend/MaliBagh_11.png" /> Mali Bagh'
            });
var format_Railwaylines_12 = new ol.format.GeoJSON();
var features_Railwaylines_12 = format_Railwaylines_12.readFeatures(json_Railwaylines_12, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Railwaylines_12 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Railwaylines_12.addFeatures(features_Railwaylines_12);
var lyr_Railwaylines_12 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Railwaylines_12, 
                style: style_Railwaylines_12,
                popuplayertitle: 'Railwaylines',
                interactive: true,
                title: '<img src="styles/legend/Railwaylines_12.png" /> Railwaylines'
            });
var format_Roads_13 = new ol.format.GeoJSON();
var features_Roads_13 = format_Roads_13.readFeatures(json_Roads_13, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Roads_13 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Roads_13.addFeatures(features_Roads_13);
var lyr_Roads_13 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Roads_13, 
                style: style_Roads_13,
                popuplayertitle: 'Roads',
                interactive: true,
                title: '<img src="styles/legend/Roads_13.png" /> Roads'
            });
var format_QWASATubewells_14 = new ol.format.GeoJSON();
var features_QWASATubewells_14 = format_QWASATubewells_14.readFeatures(json_QWASATubewells_14, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_QWASATubewells_14 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_QWASATubewells_14.addFeatures(features_QWASATubewells_14);
var lyr_QWASATubewells_14 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_QWASATubewells_14, 
                style: style_QWASATubewells_14,
                popuplayertitle: 'QWASA Tubewells',
                interactive: true,
                title: '<img src="styles/legend/QWASATubewells_14.png" /> QWASA Tubewells'
            });

lyr_GoogleHybrid_0.setVisible(true);lyr_GoogleRoad_1.setVisible(true);lyr_GoogleTerrain_2.setVisible(true);lyr_HazarGanji_3.setVisible(true);lyr_Sariab_4.setVisible(true);lyr_Brewary_5.setVisible(true);lyr_AyoubStadium_6.setVisible(true);lyr_NawanKilli_7.setVisible(true);lyr_SatelliteTown_8.setVisible(true);lyr_Pashtoonabad_9.setVisible(true);lyr_Gawalmandi_10.setVisible(true);lyr_MaliBagh_11.setVisible(true);lyr_Railwaylines_12.setVisible(true);lyr_Roads_13.setVisible(true);lyr_QWASATubewells_14.setVisible(true);
var layersList = [lyr_GoogleHybrid_0,lyr_GoogleRoad_1,lyr_GoogleTerrain_2,lyr_HazarGanji_3,lyr_Sariab_4,lyr_Brewary_5,lyr_AyoubStadium_6,lyr_NawanKilli_7,lyr_SatelliteTown_8,lyr_Pashtoonabad_9,lyr_Gawalmandi_10,lyr_MaliBagh_11,lyr_Railwaylines_12,lyr_Roads_13,lyr_QWASATubewells_14];
lyr_HazarGanji_3.set('fieldAliases', {'Id': 'Id', 'Name': 'Name', });
lyr_Sariab_4.set('fieldAliases', {'Id': 'Id', 'Name': 'Name', });
lyr_Brewary_5.set('fieldAliases', {'Id': 'Id', 'Name': 'Name', });
lyr_AyoubStadium_6.set('fieldAliases', {'Id': 'Id', 'Name': 'Name', });
lyr_NawanKilli_7.set('fieldAliases', {'Id': 'Id', 'Name': 'Name', });
lyr_SatelliteTown_8.set('fieldAliases', {'Id': 'Id', 'Name': 'Name', });
lyr_Pashtoonabad_9.set('fieldAliases', {'Id': 'Id', 'Name': 'Name', });
lyr_Gawalmandi_10.set('fieldAliases', {'Id': 'Id', 'Name': 'Name', });
lyr_MaliBagh_11.set('fieldAliases', {'Id': 'Id', 'Name': 'Name', });
lyr_Railwaylines_12.set('fieldAliases', {'TYPE': 'TYPE', });
lyr_Roads_13.set('fieldAliases', {'TYPE': 'TYPE', });
lyr_QWASATubewells_14.set('fieldAliases', {'Sno': 'Sno', 'Name_Tubew': 'Name_Tubew', 'Install Ye': 'Install Ye', 'Status': 'Status', 'Long': 'Long', 'Lat': 'Lat', 'Pump Type': 'Pump Type', 'Ignition T': 'Ignition T', 'Horse Powe': 'Horse Powe', 'Bore Depth': 'Bore Depth', 'Screen Len': 'Screen Len', 'Delivery_P': 'Delivery_P', 'Discharge': 'Discharge', 'EC (dS/m)': 'EC (dS/m)', });
lyr_HazarGanji_3.set('fieldImages', {'Id': 'Range', 'Name': 'TextEdit', });
lyr_Sariab_4.set('fieldImages', {'Id': 'Range', 'Name': 'TextEdit', });
lyr_Brewary_5.set('fieldImages', {'Id': 'Range', 'Name': 'TextEdit', });
lyr_AyoubStadium_6.set('fieldImages', {'Id': 'Range', 'Name': 'TextEdit', });
lyr_NawanKilli_7.set('fieldImages', {'Id': 'Range', 'Name': 'TextEdit', });
lyr_SatelliteTown_8.set('fieldImages', {'Id': 'Range', 'Name': 'TextEdit', });
lyr_Pashtoonabad_9.set('fieldImages', {'Id': 'Range', 'Name': 'TextEdit', });
lyr_Gawalmandi_10.set('fieldImages', {'Id': 'Range', 'Name': 'TextEdit', });
lyr_MaliBagh_11.set('fieldImages', {'Id': 'Range', 'Name': 'TextEdit', });
lyr_Railwaylines_12.set('fieldImages', {'TYPE': 'TextEdit', });
lyr_Roads_13.set('fieldImages', {'TYPE': 'TextEdit', });
lyr_QWASATubewells_14.set('fieldImages', {'Sno': 'TextEdit', 'Name_Tubew': 'TextEdit', 'Install Ye': 'TextEdit', 'Status': 'TextEdit', 'Long': 'TextEdit', 'Lat': 'TextEdit', 'Pump Type': 'TextEdit', 'Ignition T': 'TextEdit', 'Horse Powe': 'TextEdit', 'Bore Depth': 'TextEdit', 'Screen Len': 'TextEdit', 'Delivery_P': 'TextEdit', 'Discharge': 'TextEdit', 'EC (dS/m)': 'TextEdit', });
lyr_HazarGanji_3.set('fieldLabels', {'Id': 'no label', 'Name': 'inline label - always visible', });
lyr_Sariab_4.set('fieldLabels', {'Id': 'no label', 'Name': 'inline label - always visible', });
lyr_Brewary_5.set('fieldLabels', {'Id': 'no label', 'Name': 'inline label - always visible', });
lyr_AyoubStadium_6.set('fieldLabels', {'Id': 'no label', 'Name': 'inline label - always visible', });
lyr_NawanKilli_7.set('fieldLabels', {'Id': 'no label', 'Name': 'inline label - always visible', });
lyr_SatelliteTown_8.set('fieldLabels', {'Id': 'no label', 'Name': 'inline label - always visible', });
lyr_Pashtoonabad_9.set('fieldLabels', {'Id': 'no label', 'Name': 'inline label - always visible', });
lyr_Gawalmandi_10.set('fieldLabels', {'Id': 'no label', 'Name': 'inline label - always visible', });
lyr_MaliBagh_11.set('fieldLabels', {'Id': 'no label', 'Name': 'inline label - always visible', });
lyr_Railwaylines_12.set('fieldLabels', {'TYPE': 'inline label - always visible', });
lyr_Roads_13.set('fieldLabels', {'TYPE': 'inline label - always visible', });
lyr_QWASATubewells_14.set('fieldLabels', {'Sno': 'inline label - always visible', 'Name_Tubew': 'inline label - always visible', 'Install Ye': 'inline label - always visible', 'Status': 'inline label - always visible', 'Long': 'inline label - always visible', 'Lat': 'inline label - always visible', 'Pump Type': 'inline label - always visible', 'Ignition T': 'inline label - always visible', 'Horse Powe': 'inline label - always visible', 'Bore Depth': 'inline label - always visible', 'Screen Len': 'inline label - always visible', 'Delivery_P': 'inline label - always visible', 'Discharge': 'inline label - always visible', 'EC (dS/m)': 'inline label - always visible', });
lyr_QWASATubewells_14.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});