// LAM GIÓ L01 VÀ DẦM EB1 trên tường dài phía kho bao bì (z = 34,5). Lam: KT:21, KT:31 (3000×700, 7 cái). EB1: KC:20, KC:21, KC:40 (C200 d=2, L=7,2 m, 14 cái).
// Cao độ đáy lam = FL+1,350 + 14,2 m (kích thước ghi trên KT:31); vị trí EB1 quanh lam là gần đúng.
(function(){
const g=new THREE.Group(),M3=(c,o)=>new THREE.MeshStandardMaterial(Object.assign({color:c,roughness:.6},o||{}));
const eb=M3(0x2f5d8c),fr=M3(0x8c97a1),sl=M3(0xb5522d,{metalness:.3}),mesh=M3(0x222222,{transparent:true,opacity:.55});
const iL={t:'Lam gió L01',sheet:'KT:21, KT:31',rows:[['Kích thước lỗ','3000 × 700 mm'],['Vật liệu','Lam tôn mạ màu dày 0,5 mm'],['Lưới chắn côn trùng','Inox 304, mặt trong'],['Số lượng','7 cái, mỗi nhịp một cái'],['Cao độ đáy lam','FL+16,550 (cách sàn kho 14,2 m)']]};
const iE={t:'Dầm EB1',sheet:'KC:20, KC:21, KC:40',rows:[['Tiết diện','C200, dày 2,0 mm'],['Chiều dài','7.200 mm, 14 cái'],['Khối lượng','713 kg'],['Giằng chéo kèm theo','BR1, BR2 (thanh giằng Ø20)']]};
const Y0=1.35+14.2,Z=34.62,sc=new THREE.Vector3(1,1,1),q=new THREE.Quaternion().setFromEuler(new THREE.Euler(-.6,0,0)),ps=new THREE.Vector3(),mt=new THREE.Matrix4();
const slats=new THREE.InstancedMesh(new THREE.BoxGeometry(3,.02,.15),sl,42);slats.userData.info=iL;let n=0;
for(let i=0;i<7;i++){const x=(AX[i]+AX[i+1])/2;
 bx(g,x-1.5,Y0,Z-.1,x+1.5,Y0+.7,Z-.07,mesh).userData.info=iL;
 [[x-1.5,Y0-.05,x+1.5,Y0],[x-1.5,Y0+.7,x+1.5,Y0+.75]].forEach(a=>bx(g,a[0],a[1],Z-.12,a[2],a[3],Z+.02,fr).userData.info=iL);
 [x-1.55,x+1.5].forEach(a=>bx(g,a,Y0-.05,Z-.12,a+.05,Y0+.75,Z+.02,fr).userData.info=iL);
 for(let k=0;k<6;k++){ps.set(x,Y0+.07+k*.11,Z-.04);mt.compose(ps,q,sc);slats.setMatrixAt(n++,mt)}
 [Y0-.3,Y0+.95].forEach(y=>bx(g,x-3.3,y,Z+.02,x+3.3,y+.2,Z+.1,eb).userData.info=iE)}
g.add(slats);
lab('Lam gió L01 3000×700 ×7',(AX[0]+AX[1])/2,Y0+1.8,Z+.4,6,g);lab('Dầm EB1 C200 d=2',(AX[1]+AX[2])/2,Y0-.9,Z+.4,5,g);
Viewer.reg({id:'arch',layers:[['lamgio','Lam gió L01 và dầm EB1 (KT:21, KT:31, KC:21)',g]]});
})();
