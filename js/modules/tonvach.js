// VÁCH TÔN ĐỨNG 5 SÓNG (EW.1a, trên) VÀ VÁCH PANEL CÁCH NHIỆT (EW.1, dưới) bao che kho lạnh. Nguồn: KT:07, KT:20, KT:21, KC:21.
// Cao độ chuyển từ panel sang tôn (FL+10,050) lấy theo cao độ ghi trên mặt đứng, là phần suy ra. Lỗ lam gió L01 được khoét trên tường phía kho bao bì.
(function(){
const g=new THREE.Group(),YB=10.05,YT=17.85,Y0=15.55;
const cv=document.createElement('canvas');cv.width=256;cv.height=16;const c=cv.getContext('2d');c.fillStyle='#c4ccd3';c.fillRect(0,0,256,16);
for(let i=0;i<5;i++){c.fillStyle='#9aa5ae';c.fillRect(i*51+8,0,7,16);c.fillStyle='#e9eef2';c.fillRect(i*51+15,0,7,16)}c.fillStyle='#7d8892';c.fillRect(0,0,3,16);
const tx=new THREE.CanvasTexture(cv);tx.wrapS=tx.wrapT=THREE.RepeatWrapping;tx.repeat.set(1/1.07,1);
const tm=new THREE.MeshStandardMaterial({map:tx,roughness:.55,metalness:.25,side:THREE.DoubleSide,transparent:true,opacity:.55,depthWrite:false});
const pm=new THREE.MeshStandardMaterial({color:0xf0f3f5,roughness:.8,side:THREE.DoubleSide,transparent:true,opacity:.55,depthWrite:false});
const iT={t:'Vách tôn 5 sóng EW.1a',sheet:'KT:07, KT:20, KT:21, KC:21',rows:[['Vật liệu','Tôn 5 sóng mạ nhôm kẽm AZ150, mạ màu, dày 0,5 mm'],['Lắp đặt','Dựng đứng, bắt vào xà gồ vách Z200×62×68×1,8, a = 1300'],['Khung đỡ','Cột thép, xà gồ thép mạ kẽm (xem bản vẽ kết cấu)'],['Cao độ','Từ FL+10,050 đến mép mái (suy ra)'],['Diện tích ước tính','khoảng 1.362 m² (tính theo mô hình, đã trừ lỗ lam)']]};
const iP={t:'Vách panel cách nhiệt EW.1',sheet:'KT:07',rows:[['Vật liệu','Panel cách nhiệt dày 150 mm'],['Khung đỡ','Cột thép'],['Ghi chú','Độ dày panel do đơn vị thiết kế kho lạnh quyết định'],['Cao độ','Từ sàn kho đến FL+10,050 (suy ra)']]};
function sh(pts,holes){const s=new THREE.Shape(pts.map(p=>new THREE.Vector2(p[0],p[1])));(holes||[]).forEach(h=>s.holes.push(new THREE.Path(h.map(p=>new THREE.Vector2(p[0],p[1])))));return s}
function add(shape,mat,info,x,z,ry){const m=new THREE.Mesh(new THREE.ShapeGeometry(shape),mat);m.position.set(x,0,z);m.rotation.y=ry;m.userData.info=info;g.add(m)}
const rect=(x0,y0,x1,y1)=>[[x0,y0],[x1,y0],[x1,y1],[x0,y1]];
const holes=[];for(let i=0;i<7;i++){const x=(AX[i]+AX[i+1])/2;holes.push([[x-1.55,Y0-.05],[x+1.55,Y0-.05],[x+1.55,Y0+.75],[x-1.55,Y0+.75]])}
add(sh(rect(0,YB,48.05,YT)),tm,iT,0,-.03,0);add(sh(rect(0,YB,48.05,YT),holes),tm,iT,0,34.53,0);
add(sh(rect(0,1.35,48.05,YB)),pm,iP,0,-.045,0);add(sh(rect(0,1.35,48.05,YB)),pm,iP,0,34.545,0);
const gb=(a,b)=>[[0,a],[34.5,a],[34.5,b],[17.25,20.42],[0,b]];
add(sh(gb(YB,YT)),tm,iT,-.03,0,-Math.PI/2);add(sh(gb(YB,YT)),tm,iT,48.08,0,-Math.PI/2);
add(sh(rect(0,1.35,34.5,YB)),pm,iP,-.045,0,-Math.PI/2);
let last=-1;(function t(){const o=shellM.opacity>.9;if(o!==last){last=o;tm.opacity=pm.opacity=o?1:.55;tm.depthWrite=pm.depthWrite=o;D=1}requestAnimationFrame(t)})();
lab('Vách tôn 5 sóng AZ150 dày 0,5 mm (EW.1a)',24,YB+4,-.6,14,g);lab('Vách panel dày 150 (EW.1)',24,5.5,-.6,10,g);
Viewer.reg({id:'arch',layers:[['tonvach','Vách tôn 5 sóng và panel bao che (KT:07, KT:20, KT:21)',g]]});
})();
