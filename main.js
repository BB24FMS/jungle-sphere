let scene=new THREE.Scene();
let camera=new THREE.PerspectiveCamera(75,window.innerWidth/window.innerHeight,0.1,1000);
let renderer=new THREE.WebGLRenderer();
renderer.setSize(window.innerWidth,window.innerHeight);
document.body.appendChild(renderer.domElement);

const light=new THREE.DirectionalLight(0xffffff,1);
light.position.set(10,20,10);
scene.add(light);

const ground=new THREE.Mesh(
 new THREE.PlaneGeometry(200,200),
 new THREE.MeshStandardMaterial({color:0x228822})
);
ground.rotation.x=-Math.PI/2;
scene.add(ground);

const player=new THREE.Mesh(
 new THREE.SphereGeometry(1),
 new THREE.MeshStandardMaterial({color:0x00aaff})
);
player.position.y=1;
scene.add(player);

camera.position.set(0,5,10);

window.addEventListener('keydown',e=>{
 if(e.key==='a') player.position.x-=0.5;
 if(e.key==='d') player.position.x+=0.5;
});

function animate(){
 requestAnimationFrame(animate);
 camera.lookAt(player.position);
 renderer.render(scene,camera);
}
animate();