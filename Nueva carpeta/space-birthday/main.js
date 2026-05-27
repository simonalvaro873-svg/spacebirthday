import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.152.2/build/three.module.js';

////////////////////////////////////////////////////////
// ESCENA
////////////////////////////////////////////////////////

const scene = new THREE.Scene();

////////////////////////////////////////////////////////
// CAMARA
////////////////////////////////////////////////////////

const camera = new THREE.PerspectiveCamera(
    75,
    window.innerWidth/window.innerHeight,
    0.1,
    3000
);

camera.position.z = 60;

////////////////////////////////////////////////////////
// RENDER
////////////////////////////////////////////////////////

const renderer = new THREE.WebGLRenderer({
    antialias:true
});

renderer.setSize(
    window.innerWidth,
    window.innerHeight
);

renderer.setPixelRatio(
    window.devicePixelRatio
);

document.body.appendChild(
    renderer.domElement
);

////////////////////////////////////////////////////////
// MUSICA AUTOMATICA
////////////////////////////////////////////////////////

const listener = new THREE.AudioListener();

camera.add(listener);

const sound = new THREE.Audio(listener);

const audioLoader = new THREE.AudioLoader();

audioLoader.load(
    '/music.mp3',

    function(buffer){

        sound.setBuffer(buffer);

        sound.setLoop(true);

        sound.setVolume(0.5);

        sound.play();
    }
);

////////////////////////////////////////////////////////
// ESTRELLAS
////////////////////////////////////////////////////////

const starsGeometry =
new THREE.BufferGeometry();

const starsCount = 50000;

const starsPositions = [];

for(let i=0; i<starsCount; i++){

    starsPositions.push(
        (Math.random()-0.5)*2000
    );

    starsPositions.push(
        (Math.random()-0.5)*2000
    );

    starsPositions.push(
        (Math.random()-0.5)*2000
    );
}

starsGeometry.setAttribute(
    'position',
    new THREE.Float32BufferAttribute(
        starsPositions,
        3
    )
);

const starsMaterial =
new THREE.PointsMaterial({

    color:0xffffff,

    size:0.3
});

const stars =
new THREE.Points(
    starsGeometry,
    starsMaterial
);

scene.add(stars);

////////////////////////////////////////////////////////
// GALAXIA GIRANDO
////////////////////////////////////////////////////////

const galaxyGeometry =
new THREE.BufferGeometry();

const galaxyCount = 20000;

const galaxyPositions = [];

for(let i=0; i<galaxyCount; i++){

    const radius = Math.random()*200;

    const angle = radius * 0.3;

    galaxyPositions.push(
        Math.cos(angle)*radius
    );

    galaxyPositions.push(
        (Math.random()-0.5)*20
    );

    galaxyPositions.push(
        Math.sin(angle)*radius
    );
}

galaxyGeometry.setAttribute(
    'position',
    new THREE.Float32BufferAttribute(
        galaxyPositions,
        3
    )
);

const galaxyMaterial =
new THREE.PointsMaterial({

    color:0x66ccff,

    size:0.25
});

const galaxy =
new THREE.Points(
    galaxyGeometry,
    galaxyMaterial
);

scene.add(galaxy);

////////////////////////////////////////////////////////
// PLANETA REALISTA
////////////////////////////////////////////////////////

const planetGeometry =
new THREE.SphereGeometry(
    10,
    128,
    128
);

const planetMaterial =
new THREE.MeshStandardMaterial({

    color:0x2266ff,

    emissive:0x1133ff,

    emissiveIntensity:1,

    roughness:0.6,

    metalness:0.4
});

const planet =
new THREE.Mesh(
    planetGeometry,
    planetMaterial
);

scene.add(planet);

////////////////////////////////////////////////////////
// ATMOSFERA
////////////////////////////////////////////////////////

const glowGeometry =
new THREE.SphereGeometry(
    11,
    128,
    128
);

const glowMaterial =
new THREE.MeshBasicMaterial({

    color:0x00d9ff,

    transparent:true,

    opacity:0.2
});

const glow =
new THREE.Mesh(
    glowGeometry,
    glowMaterial
);

scene.add(glow);

////////////////////////////////////////////////////////
// METEORITOS
////////////////////////////////////////////////////////

const meteors = [];

for(let i=0; i<25; i++){

    const geometry =
    new THREE.SphereGeometry(
        0.3,
        8,
        8
    );

    const material =
    new THREE.MeshBasicMaterial({
        color:0xffffff
    });

    const meteor =
    new THREE.Mesh(
        geometry,
        material
    );

    meteor.position.set(
        Math.random()*400-200,
        Math.random()*200,
        Math.random()*400-200
    );

    scene.add(meteor);

    meteors.push(meteor);
}

////////////////////////////////////////////////////////
// LUCES
////////////////////////////////////////////////////////

const light =
new THREE.PointLight(
    0xffffff,
    4
);

light.position.set(
    30,
    30,
    30
);

scene.add(light);

const ambient =
new THREE.AmbientLight(
    0xffffff,
    0.3
);

scene.add(ambient);

////////////////////////////////////////////////////////
// MOUSE INTERACTIVO
////////////////////////////////////////////////////////

document.addEventListener(
    'mousemove',
    (event)=>{

        const x =
        (event.clientX/window.innerWidth)-0.5;

        const y =
        (event.clientY/window.innerHeight)-0.5;

        camera.position.x = x * 20;

        camera.position.y = -y * 10;
    }
);

////////////////////////////////////////////////////////
// EXPLOSION DE PARTICULAS
////////////////////////////////////////////////////////

const explosionGeometry =
new THREE.BufferGeometry();

const explosionCount = 15000;

const explosionPositions = [];

for(let i=0; i<explosionCount; i++){

    explosionPositions.push(
        (Math.random()-0.5)*80
    );

    explosionPositions.push(
        (Math.random()-0.5)*80
    );

    explosionPositions.push(
        (Math.random()-0.5)*80
    );
}

explosionGeometry.setAttribute(
    'position',
    new THREE.Float32BufferAttribute(
        explosionPositions,
        3
    )
);

const explosionMaterial =
new THREE.PointsMaterial({

    color:0xffffff,

    size:0.15
});

const explosion =
new THREE.Points(
    explosionGeometry,
    explosionMaterial
);

scene.add(explosion);

////////////////////////////////////////////////////////
// ANIMACION
////////////////////////////////////////////////////////

function animate(){

    requestAnimationFrame(animate);

    planet.rotation.y += 0.002;

    glow.rotation.y += 0.001;

    stars.rotation.y += 0.0002;

    galaxy.rotation.y += 0.0008;

    explosion.rotation.y += 0.001;

    meteors.forEach(meteor=>{

        meteor.position.x -= 1.5;

        meteor.position.y -= 0.2;

        if(meteor.position.x < -300){

            meteor.position.x = 300;
        }
    });

    camera.lookAt(0,0,0);

    renderer.render(
        scene,
        camera
    );
}

animate();

////////////////////////////////////////////////////////
// RESPONSIVE
////////////////////////////////////////////////////////

window.addEventListener(
    'resize',
    ()=>{

        camera.aspect =
        window.innerWidth /
        window.innerHeight;

        camera.updateProjectionMatrix();

        renderer.setSize(
            window.innerWidth,
            window.innerHeight
        );
});