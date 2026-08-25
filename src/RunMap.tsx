import { useMemo } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { WebView } from 'react-native-webview';
import { RoutePoint } from './domain';

export default function RunMap({points,height=260}:{points:RoutePoint[];height?:number}){
  const html=useMemo(()=>{
    if(!points.length)return '';
    const route=JSON.stringify(points.map(p=>[p.latitude,p.longitude]));
    const center=points[Math.floor(points.length/2)]||points[0];
    return `<!doctype html><html><head><meta name="viewport" content="width=device-width,initial-scale=1,maximum-scale=1,user-scalable=no"/><link rel="stylesheet" href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css"/><style>html,body,#map{height:100%;margin:0;background:#07111f}.leaflet-control-attribution{font-size:8px}.leaflet-control-zoom{display:none}</style></head><body><div id="map"></div><script src="https://unpkg.com/leaflet@1.9.4/dist/leaflet.js"></script><script>const pts=${route};const map=L.map('map',{zoomControl:false,attributionControl:true}).setView([${center.latitude},${center.longitude}],15);L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',{maxZoom:19,attribution:'© OpenStreetMap'}).addTo(map);if(pts.length){const line=L.polyline(pts,{color:'#22d3ee',weight:5,opacity:.95}).addTo(map);if(pts.length>1)map.fitBounds(line.getBounds(),{padding:[24,24]});L.circleMarker(pts[0],{radius:7,color:'#22c55e',fillColor:'#22c55e',fillOpacity:1}).addTo(map);L.circleMarker(pts[pts.length-1],{radius:7,color:'#f97316',fillColor:'#f97316',fillOpacity:1}).addTo(map)}</script></body></html>`;
  },[points]);
  if(!points.length)return <View style={[s.empty,{height}]}><Text style={s.pin}>⌖</Text><Text style={s.title}>Aguardando sinal GPS</Text><Text style={s.sub}>Distância e pace funcionam mesmo sem carregar os blocos visuais do mapa.</Text></View>;
  return <View style={[s.wrap,{height}]}><WebView source={{html}} originWhitelist={['*']} javaScriptEnabled domStorageEnabled scrollEnabled={false} style={s.web}/></View>;
}
const s=StyleSheet.create({wrap:{overflow:'hidden',borderRadius:18,borderWidth:1,borderColor:'#253b55',backgroundColor:'#0b1727'},web:{flex:1,backgroundColor:'#07111f'},empty:{borderRadius:18,borderWidth:1,borderColor:'#253b55',backgroundColor:'#0d1a2c',alignItems:'center',justifyContent:'center',padding:24},pin:{fontSize:34,color:'#22d3ee'},title:{fontSize:16,fontWeight:'900',color:'#f8fafc',marginTop:8},sub:{fontSize:11.5,color:'#94a3b8',textAlign:'center',marginTop:5,lineHeight:17}});
