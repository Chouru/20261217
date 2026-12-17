import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.js';

    const FALLBACK_QUESTIONS = [
      { question: '飼養箱的加溫墊應如何放置，才能讓守宮自行調節體溫？', options: { A: '覆蓋全部箱底', B: '貼在箱外底部約 1/3～1/2 並搭配溫控器', C: '放進水盆裡', D: '使用會局部過熱的加溫石' }, answer: 'B', hint: '保留冷區並監測溫度，讓守宮能選擇合適的位置。' },
      { question: '豹紋守宮通常在哪個時段比較活躍？', options: { A: '晨昏與夜間', B: '正午烈日下', C: '全天在水中', D: '只在冬天活動' }, answer: 'A', hint: '白天常躲藏休息，傍晚與夜晚較常外出活動。' },
      { question: '餵食昆蟲前，常見的營養補充方式是什麼？', options: { A: '泡在熱水裡煮熟', B: '依需求裹上鈣粉或營養補充品', C: '沾果醬', D: '改餵蔬菜' }, answer: 'B', hint: '營養補充品可依守宮年齡、飲食與獸醫建議安排。' },
      { question: '豹紋守宮尾巴明顯變細，可能代表什麼？', options: { A: '一定非常健康', B: '準備長出翅膀', C: '可能有營養或健康問題，需觀察並諮詢獸醫', D: '正常換牙現象' }, answer: 'C', hint: '尾巴是重要的脂肪儲存部位，體態變化值得留意。' },
      { question: '設置濕躲的主要用途之一是什麼？', options: { A: '讓守宮游泳', B: '提供局部濕度，協助脫皮', C: '取代水盆', D: '取代所有躲避屋' }, answer: 'B', hint: '濕躲內可放濕潤水苔或紙巾，並保持清潔。' },
      { question: '新手為豹紋守宮選底材，哪一項通常較安全、容易清潔？', options: { A: '鬆散細砂', B: '廚房紙巾', C: '木屑碎片', D: '尖銳石粒' }, answer: 'B', hint: '紙巾方便更換，也能觀察排泄物與健康狀況。' },
      { question: '發現守宮有殘留舊皮時，怎麼處理較恰當？', options: { A: '用力硬撕', B: '先提供適當濕度，必要時溫和處理並求助獸醫', C: '塗酒精', D: '用剪刀剪皮' }, answer: 'B', hint: '硬扯可能造成皮膚或眼睛受傷。' },
      { question: '飼養箱的飲水盆應如何選擇與照護？', options: { A: '深水大盆且不換水', B: '穩固淺盆，定期清洗並換新鮮飲水', C: '改放含糖飲料', D: '不需要飲水' }, answer: 'B', hint: '淺而穩固的水盆更安全，並要維持清潔。' },
      { question: '剛到新家的守宮，最適合先怎麼照顧？', options: { A: '每天長時間把玩', B: '提供安靜環境，讓牠先適應並減少打擾', C: '立刻與其他守宮混養', D: '放進密閉盒' }, answer: 'B', hint: '豹紋守宮偏獨居，新環境需要適應時間。' },
      { question: '哪一種昆蟲脂肪較高，通常不宜當作長期唯一主食？', options: { A: '依營養規劃輪替的主食昆蟲', B: '蠟蟲', C: '乾淨飲水', D: '適當補充品' }, answer: 'B', hint: '高脂肪餌料適合作為偶爾點心，不宜長期大量餵食。' },
      { question: '成體豹紋守宮的飼養箱，文章建議至少準備多大的空間？', options: { A: '約 40 × 30 × 20 公分', B: '鞋盒大小即可', C: '完全密閉的罐子', D: '沒有底面積限制' }, answer: 'A', hint: '飼養箱需有足夠活動空間與良好通風。' },
      { question: '豹紋守宮飼養箱的熱區與冷區，建議溫度大約為何？', options: { A: '熱區 30–32°C、冷區 24–26°C', B: '兩區都維持 40°C', C: '兩區都低於 10°C', D: '不必測量溫度' }, answer: 'A', hint: '建立溫度梯度，並使用溫度計與溫控器管理。' },
      { question: '日常飼養環境的整體濕度，文章建議大約維持多少？', options: { A: '0–10%', B: '40–60%', C: '長期 100%', D: '濕度完全不重要' }, answer: 'B', hint: '一般環境維持適中濕度，脫皮時另提供局部濕躲。' },
      { question: '豹紋守宮適合和其他個體長期混養嗎？', options: { A: '適合，越多越好', B: '只要同品系就適合', C: '偏向獨居，應避免混養', D: '只需共用一個躲避屋' }, answer: 'C', hint: '混養可能造成壓力、爭鬥或交叉感染。' }
    ];

    const canvas = document.getElementById('game-canvas');
    const scene = new THREE.Scene();
    const levelPalettes = [
      { sky: '#e8c995', ground: '#d3ad68', path: '#eed49a', fog: '#e8c995' },
      { sky: '#8bb8a1', ground: '#4f8058', path: '#967d54', fog: '#8bb8a1' },
      { sky: '#aab8c2', ground: '#68835f', path: '#53575a', fog: '#aab8c2' },
      { sky: '#e6b8c5', ground: '#b8c58a', path: '#ead8a8', fog: '#e6b8c5' }
    ];
    scene.background = new THREE.Color(levelPalettes[0].sky);
    scene.fog = new THREE.Fog(levelPalettes[0].fog, 22, 42);

    const camera = new THREE.PerspectiveCamera(42, window.innerWidth / window.innerHeight, 0.1, 100);
    camera.position.set(0, 15, 17);
    camera.lookAt(0, 0, 0);

    const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 0.86;

    scene.add(new THREE.HemisphereLight('#f5fff0', '#526247', 1.25));
    const sun = new THREE.DirectionalLight('#fff0d4', 2.1);
    sun.position.set(-7, 12, 8);
    sun.castShadow = true;
    sun.shadow.mapSize.set(2048, 2048);
    sun.shadow.camera.left = -14;
    sun.shadow.camera.right = 14;
    sun.shadow.camera.top = 14;
    sun.shadow.camera.bottom = -14;
    scene.add(sun);

    const levelGroups = [new THREE.Group(), new THREE.Group(), new THREE.Group(), new THREE.Group()];
    levelGroups.forEach((group) => scene.add(group));

    function addGroundAndPath(group, palette, pathWidth = 4.2) {
      const ground = new THREE.Mesh(
        new THREE.PlaneGeometry(24, 22),
        new THREE.MeshStandardMaterial({ color: palette.ground, roughness: 1 })
      );
      ground.rotation.x = -Math.PI / 2;
      ground.receiveShadow = true;
      group.add(ground);
      const path = new THREE.Mesh(
        new THREE.PlaneGeometry(pathWidth, 20),
        new THREE.MeshStandardMaterial({ color: palette.path, roughness: 1 })
      );
      path.rotation.x = -Math.PI / 2;
      path.position.set(0, 0.012, 0);
      path.receiveShadow = true;
      group.add(path);
    }

    function addSteppingStones(group, color = '#aaa184') {
      for (let index = 0; index < 11; index += 1) {
        const stone = new THREE.Mesh(
          new THREE.CylinderGeometry(0.35 + (index % 3) * 0.06, 0.4, 0.09, 7),
          new THREE.MeshStandardMaterial({ color: index % 2 ? color : '#b4a98b', roughness: 1 })
        );
        stone.position.set(Math.sin(index * 1.7) * 0.95, 0.08, 7 - index * 1.35);
        stone.rotation.y = index * 0.43;
        stone.castShadow = true;
        stone.receiveShadow = true;
        group.add(stone);
      }
    }

    function addRock(x, z, scale, color = '#9b9b80', target = scene) {
      const rock = new THREE.Mesh(new THREE.DodecahedronGeometry(0.55, 0), new THREE.MeshStandardMaterial({ color, roughness: 1 }));
      rock.position.set(x, 0.2 * scale, z);
      rock.scale.set(scale * 1.2, scale * 0.65, scale);
      rock.rotation.y = Math.random() * Math.PI;
      rock.castShadow = true;
      rock.receiveShadow = true;
      target.add(rock);
    }

    function addPlant(x, z, color = '#4f8661', target = scene, height = 0.8) {
      const group = new THREE.Group();
      const stemMaterial = new THREE.MeshStandardMaterial({ color: '#6f8250', roughness: 1 });
      for (let index = 0; index < 3; index += 1) {
        const leaf = new THREE.Mesh(new THREE.ConeGeometry(0.16, height, 5), new THREE.MeshStandardMaterial({ color, roughness: 0.9 }));
        leaf.position.set((index - 1) * 0.22, height * 0.52, 0);
        leaf.rotation.z = (index - 1) * -0.5;
        leaf.castShadow = true;
        group.add(leaf);
      }
      const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.05, 0.45, 6), stemMaterial);
      stem.scale.y = height / 0.8;
      stem.position.y = height * 0.25;
      group.add(stem);
      group.position.set(x, 0, z);
      target.add(group);
    }

    function addTree(group, x, z, height, canopyColor, trunkColor = '#70513a') {
      const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.28, height, 8), new THREE.MeshStandardMaterial({ color: trunkColor, roughness: 1 }));
      trunk.position.set(x, height / 2, z);
      trunk.castShadow = true;
      group.add(trunk);
      for (let tier = 0; tier < 3; tier += 1) {
        const canopy = new THREE.Mesh(new THREE.SphereGeometry(0.9 - tier * 0.12, 9, 7), new THREE.MeshStandardMaterial({ color: canopyColor, roughness: 1 }));
        canopy.position.set(x + (tier % 2 ? 0.25 : -0.2), height * 0.72 + tier * 0.42, z);
        canopy.scale.set(1.15, 0.82, 1);
        canopy.castShadow = true;
        group.add(canopy);
      }
    }

    function addDesertTree(group, x, z) {
      const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.27, 1.8, 7), new THREE.MeshStandardMaterial({ color: '#765638', roughness: 1 }));
      trunk.position.set(x, 0.9, z);
      trunk.castShadow = true;
      group.add(trunk);
      for (const direction of [-1, 1]) {
        const branch = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.15, 0.9, 7), trunk.material);
        branch.position.set(x + direction * 0.38, 1.38, z);
        branch.rotation.z = direction * -0.7;
        branch.castShadow = true;
        group.add(branch);
        const arm = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.12, 0.7, 7), trunk.material);
        arm.position.set(x + direction * 0.65, 1.78, z);
        arm.castShadow = true;
        group.add(arm);
      }
      const crown = new THREE.Mesh(new THREE.SphereGeometry(0.65, 9, 7), new THREE.MeshStandardMaterial({ color: '#75874c', roughness: 1 }));
      crown.position.set(x, 2.45, z);
      crown.scale.set(1.2, 0.7, 1);
      group.add(crown);
    }

    function addCactus(group, x, z, scale = 1) {
      const cactusMaterial = new THREE.MeshStandardMaterial({ color: '#5e8a4c', roughness: 0.88 });
      const body = new THREE.Mesh(new THREE.CapsuleGeometry(0.2 * scale, 0.9 * scale, 5, 8), cactusMaterial);
      body.position.set(x, 0.52 * scale, z);
      body.castShadow = true;
      group.add(body);
      for (const side of [-1, 1]) {
        const arm = new THREE.Mesh(new THREE.CapsuleGeometry(0.12 * scale, 0.42 * scale, 4, 7), cactusMaterial);
        arm.position.set(x + side * 0.24 * scale, 0.63 * scale, z);
        arm.rotation.z = side * -0.55;
        group.add(arm);
      }
    }

    function addScorpion(group, x, z) {
      const scorpion = new THREE.Group();
      const shell = new THREE.MeshStandardMaterial({ color: '#8f4c2b', roughness: 0.7 });
      const body = new THREE.Mesh(new THREE.SphereGeometry(0.32, 10, 8), shell);
      body.scale.set(1.35, 0.55, 1);
      scorpion.add(body);
      for (const side of [-1, 1]) {
        for (let leg = 0; leg < 3; leg += 1) {
          const limb = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.045, 0.45, 5), shell);
          limb.position.set(side * (0.25 + leg * 0.04), -0.1, (leg - 1) * 0.22);
          limb.rotation.z = side * 0.8;
          limb.rotation.x = (leg - 1) * 0.25;
          scorpion.add(limb);
        }
        const claw = new THREE.Mesh(new THREE.SphereGeometry(0.15, 8, 6), shell);
        claw.position.set(side * 0.48, 0, 0.35);
        claw.scale.set(1.4, 0.7, 1);
        scorpion.add(claw);
      }
      for (let segment = 0; segment < 4; segment += 1) {
        const link = new THREE.Mesh(new THREE.SphereGeometry(0.12 - segment * 0.015, 8, 6), shell);
        link.position.set(0, 0.1 + segment * 0.12, -0.32 - segment * 0.12);
        scorpion.add(link);
      }
      const stinger = new THREE.Mesh(new THREE.ConeGeometry(0.09, 0.24, 7), new THREE.MeshStandardMaterial({ color: '#3e241e' }));
      stinger.position.set(0, 0.58, -0.78);
      scorpion.add(stinger);
      scorpion.position.set(x, 0.2, z);
      group.add(scorpion);
    }

    function addCamel(group, x, z) {
      const camel = new THREE.Group();
      const coat = new THREE.MeshStandardMaterial({ color: '#b98550', roughness: 0.95 });
      const darkCoat = new THREE.MeshStandardMaterial({ color: '#855a3b', roughness: 1 });
      const body = new THREE.Mesh(new THREE.SphereGeometry(0.76, 12, 9), coat);
      body.scale.set(1.25, 0.85, 0.72);
      body.position.y = 1.16;
      camel.add(body);
      for (const humpX of [-0.32, 0.3]) {
        const hump = new THREE.Mesh(new THREE.SphereGeometry(0.35, 10, 8), coat);
        hump.position.set(humpX, 1.82, -0.02);
        hump.scale.set(0.8, 1.25, 0.8);
        camel.add(hump);
      }
      const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.29, 1.2, 9), coat);
      neck.position.set(0.68, 1.75, 0.02);
      neck.rotation.z = -0.28;
      camel.add(neck);
      const head = new THREE.Mesh(new THREE.SphereGeometry(0.32, 10, 8), coat);
      head.position.set(0.9, 2.38, 0.04);
      head.scale.set(1.2, 0.8, 0.8);
      camel.add(head);
      const muzzle = new THREE.Mesh(new THREE.SphereGeometry(0.22, 8, 6), darkCoat);
      muzzle.position.set(1.12, 2.24, 0.08);
      camel.add(muzzle);
      for (const legX of [-0.48, 0.42]) {
        for (const side of [-1, 1]) {
          const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.12, 0.9, 7), coat);
          leg.position.set(legX, 0.48, side * 0.34);
          camel.add(leg);
          const foot = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.14, 0.2), darkCoat);
          foot.position.set(legX, 0.08, side * 0.34);
          camel.add(foot);
        }
      }
      for (const side of [-1, 1]) {
        const ear = new THREE.Mesh(new THREE.ConeGeometry(0.09, 0.3, 6), coat);
        ear.position.set(0.76, 2.67, side * 0.2);
        camel.add(ear);
        const eye = new THREE.Mesh(new THREE.SphereGeometry(0.045, 7, 6), new THREE.MeshBasicMaterial({ color: '#241a15' }));
        eye.position.set(0.96, 2.43, side * 0.25);
        camel.add(eye);
      }
      camel.position.set(x, 0, z);
      camel.rotation.y = x < 0 ? 0.3 : Math.PI - 0.3;
      camel.scale.setScalar(0.82);
      camel.traverse((object) => { if (object.isMesh) object.castShadow = true; });
      group.add(camel);
    }

    function addMonkey(group, x, y, z) {
      const monkey = new THREE.Group();
      const fur = new THREE.MeshStandardMaterial({ color: '#79523b', roughness: 0.95 });
      const face = new THREE.MeshStandardMaterial({ color: '#d8ad83', roughness: 0.9 });
      const body = new THREE.Mesh(new THREE.SphereGeometry(0.45, 10, 8), fur);
      body.scale.set(0.75, 1.2, 0.72);
      body.position.y = 0.62;
      monkey.add(body);
      const head = new THREE.Mesh(new THREE.SphereGeometry(0.32, 10, 8), fur);
      head.position.y = 1.22;
      monkey.add(head);
      const muzzle = new THREE.Mesh(new THREE.SphereGeometry(0.2, 8, 6), face);
      muzzle.position.set(0, 1.13, 0.25);
      muzzle.scale.set(1.15, 0.8, 0.7);
      monkey.add(muzzle);
      for (const side of [-1, 1]) {
        const ear = new THREE.Mesh(new THREE.SphereGeometry(0.13, 8, 6), face);
        ear.position.set(side * 0.29, 1.24, 0);
        monkey.add(ear);
        const eye = new THREE.Mesh(new THREE.SphereGeometry(0.035, 7, 6), new THREE.MeshBasicMaterial({ color: '#241b16' }));
        eye.position.set(side * 0.12, 1.29, 0.27);
        monkey.add(eye);
        const arm = new THREE.Mesh(new THREE.CapsuleGeometry(0.08, 0.5, 3, 6), fur);
        arm.position.set(side * 0.37, 0.76, 0.08);
        arm.rotation.z = side * -0.65;
        monkey.add(arm);
        const leg = new THREE.Mesh(new THREE.CapsuleGeometry(0.09, 0.34, 3, 6), fur);
        leg.position.set(side * 0.2, 0.2, 0.12);
        leg.rotation.z = side * 0.35;
        monkey.add(leg);
      }
      const tailCurve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(0, 0.55, -0.22), new THREE.Vector3(-0.2, 0.25, -0.55),
        new THREE.Vector3(0.1, 0.12, -0.83), new THREE.Vector3(0.35, 0.35, -0.78)
      ]);
      const tail = new THREE.Mesh(new THREE.TubeGeometry(tailCurve, 12, 0.045, 6, false), fur);
      monkey.add(tail);
      monkey.position.set(x, y, z);
      monkey.rotation.y = Math.PI;
      monkey.scale.setScalar(0.78);
      monkey.traverse((object) => { if (object.isMesh) object.castShadow = true; });
      group.add(monkey);
      return monkey;
    }

    function addFlowerPatch(group, x, z, count = 12) {
      const colors = ['#e86d73', '#f0c84b', '#a76bb5', '#f4eee0', '#e58a4d'];
      for (let index = 0; index < count; index += 1) {
        const angle = index * 2.4;
        const radius = 0.25 + (index % 4) * 0.17;
        const flower = new THREE.Group();
        const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.025, 0.32, 5), new THREE.MeshStandardMaterial({ color: '#477447', roughness: 1 }));
        stem.position.y = 0.16;
        flower.add(stem);
        const center = new THREE.Mesh(new THREE.SphereGeometry(0.055, 7, 6), new THREE.MeshStandardMaterial({ color: '#e9c85d', roughness: 0.8 }));
        center.position.y = 0.34;
        flower.add(center);
        const petalMaterial = new THREE.MeshStandardMaterial({ color: colors[index % colors.length], roughness: 0.8 });
        for (let petalIndex = 0; petalIndex < 5; petalIndex += 1) {
          const petal = new THREE.Mesh(new THREE.SphereGeometry(0.065, 7, 6), petalMaterial);
          const petalAngle = (petalIndex / 5) * Math.PI * 2;
          petal.position.set(Math.cos(petalAngle) * 0.09, 0.34, Math.sin(petalAngle) * 0.09);
          petal.scale.set(1, 0.72, 0.72);
          flower.add(petal);
        }
        flower.position.set(x + Math.cos(angle) * radius, 0, z + Math.sin(angle) * radius);
        group.add(flower);
      }
    }

    const partyBalloons = [];

    function addPartyBalloon(group, x, y, z, color, offset = 0) {
      const balloon = new THREE.Group();
      const material = new THREE.MeshStandardMaterial({ color, roughness: 0.38, metalness: 0.05 });
      const orb = new THREE.Mesh(new THREE.SphereGeometry(0.48, 12, 10), material);
      orb.scale.set(0.8, 1.12, 0.76);
      balloon.add(orb);
      const knot = new THREE.Mesh(new THREE.ConeGeometry(0.08, 0.16, 6), material);
      knot.rotation.x = Math.PI;
      knot.position.y = -0.54;
      balloon.add(knot);
      const stringCurve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(0, -0.58, 0), new THREE.Vector3(0.12, -0.9, 0), new THREE.Vector3(-0.06, -1.2, 0)
      ]);
      balloon.add(new THREE.Mesh(new THREE.TubeGeometry(stringCurve, 8, 0.012, 4, false), new THREE.MeshBasicMaterial({ color: '#f4e8d5' })));
      balloon.position.set(x, y, z);
      balloon.userData.floatOffset = offset;
      balloon.userData.baseY = y;
      partyBalloons.push(balloon);
      group.add(balloon);
    }

    function addFirefly(group, x, y, z) {
      const insect = new THREE.Group();
      const body = new THREE.Mesh(new THREE.SphereGeometry(0.075, 7, 6), new THREE.MeshStandardMaterial({ color: '#d5c95d', emissive: '#9e9a29', emissiveIntensity: 0.8 }));
      insect.add(body);
      for (const side of [-1, 1]) {
        const wing = new THREE.Mesh(new THREE.SphereGeometry(0.07, 6, 5), new THREE.MeshStandardMaterial({ color: '#dce9cf', transparent: true, opacity: 0.72 }));
        wing.position.set(side * 0.08, 0.025, 0);
        wing.scale.set(1.4, 0.25, 0.75);
        insect.add(wing);
      }
      insect.position.set(x, y, z);
      insect.userData.floatSeed = x * 2 + z;
      group.add(insect);
    }

    function buildLevelEnvironments() {
      const [desert, jungle, street] = levelGroups;
      addGroundAndPath(desert, levelPalettes[0]);
      addSteppingStones(desert, '#c2a16a');
      for (const [x, z, scale] of [[-8, -6, 1.4], [8, -6.5, 1.2], [-8.5, 2, 1.1], [8, 3, 1.3], [-6, 7, 0.9], [6.8, 7, 1]]) addRock(x, z, scale, '#bd9a60', desert);
      for (const [x, z] of [[-7, -3], [7.2, -2.5], [-7.3, 5], [7.6, 5.5]]) addCactus(desert, x, z, 1.1);
      addDesertTree(desert, -5.8, -7);
      addDesertTree(desert, 5.9, 6.5);
      addScorpion(desert, -2.9, 3.8);
      addScorpion(desert, 3.2, -2.5);
      addCamel(desert, -6.2, 2.8);
      addCamel(desert, 6.1, -3.1);
      addRock(-2, -6, 1.5, '#d7b87d', desert);
      addRock(2.6, 5.4, 1.2, '#c6a367', desert);

      addGroundAndPath(jungle, levelPalettes[1]);
      for (const [x, z, scale] of [[-8, -6, 1.2], [8, -6.5, 1.3], [-8.5, 2, 1], [8, 3, 1.1], [-6, 7, 1], [6.8, 7, 1.2]]) addRock(x, z, scale, '#657d58', jungle);
      const lake = new THREE.Mesh(new THREE.CircleGeometry(2.45, 32), new THREE.MeshStandardMaterial({ color: '#448e9a', roughness: 0.28, metalness: 0.12, transparent: true, opacity: 0.88 }));
      lake.rotation.x = -Math.PI / 2;
      lake.scale.set(1.25, 0.72, 1);
      lake.position.set(4.7, 0.045, 3.4);
      jungle.add(lake);
      for (const [x, z, height] of [[-8, -7, 5], [-5.8, -8, 5.8], [-8.4, -2, 4.8], [-7.7, 4, 5.3], [-5.9, 7.5, 4.7], [8, -7, 5.6], [6, -8, 5], [8.3, -2, 4.9], [7.7, 5, 5.5], [5.9, 7.8, 4.8], [-3, -8.5, 4.2], [3, -8.2, 4.4]]) addTree(jungle, x, z, height, '#286746');
      for (const [x, z, height] of [[-4.7, -4.5, 1.5], [4.3, -5, 1.4], [-7, 1.8, 1.6], [7.4, 1, 1.5], [-5.5, 5, 1.3], [1.5, 6.5, 1.7]]) addPlant(x, z, '#4b9661', jungle, height);
      for (let index = 0; index < 18; index += 1) addFirefly(jungle, Math.sin(index * 2.4) * 6, 0.8 + (index % 4) * 0.34, Math.cos(index * 1.7) * 6);
      addMonkey(jungle, -6.7, 2.5, -4.8);
      addMonkey(jungle, 6.6, 2.2, -5.2);
      addMonkey(jungle, -7.1, 1.8, 3.8);

      addGroundAndPath(street, levelPalettes[2], 5.2);
      const road = new THREE.Mesh(new THREE.PlaneGeometry(5.2, 22), new THREE.MeshStandardMaterial({ color: '#4a5053', roughness: 0.94 }));
      road.rotation.x = -Math.PI / 2;
      road.position.y = 0.035;
      street.add(road);
      for (let index = 0; index < 12; index += 1) {
        const marking = new THREE.Mesh(new THREE.PlaneGeometry(0.16, 0.9), new THREE.MeshStandardMaterial({ color: '#f1dda1', roughness: 1 }));
        marking.rotation.x = -Math.PI / 2;
        marking.position.set(0, 0.055, 9 - index * 1.65);
        street.add(marking);
      }
      for (const side of [-1, 1]) {
        for (let index = 0; index < 5; index += 1) {
          const z = -8 + index * 4;
          const sidewalk = new THREE.Mesh(new THREE.BoxGeometry(1.2, 0.16, 3.6), new THREE.MeshStandardMaterial({ color: '#a7a49b', roughness: 1 }));
          sidewalk.position.set(side * 3.1, 0.08, z);
          sidewalk.receiveShadow = true;
          street.add(sidewalk);
          addTree(street, side * (5.1 + (index % 2) * 0.5), z, 2.6 + (index % 2) * 0.4, '#477a4d');
          const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.1, 3.4, 7), new THREE.MeshStandardMaterial({ color: '#41494b', metalness: 0.45, roughness: 0.6 }));
          pole.position.set(side * 4, 1.7, z + 1.1);
          street.add(pole);
          const arm = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.8, 7), pole.material);
          arm.rotation.z = Math.PI / 2;
          arm.position.set(side * 3.65, 3.25, z + 1.1);
          street.add(arm);
          const lamp = new THREE.Mesh(new THREE.SphereGeometry(0.16, 8, 6), new THREE.MeshStandardMaterial({ color: '#ffe6a0', emissive: '#ffcb5c', emissiveIntensity: 0.5 }));
          lamp.position.set(side * 3.3, 3.2, z + 1.1);
          street.add(lamp);
        }
      }
      for (const [x, z, shirt] of [[-3.1, -3.2, '#c85c54'], [3.1, 3.3, '#4e7893'], [-3.1, 5.5, '#d7bd64'], [3.1, -6.2, '#78599a']]) addPedestrian(street, x, z, shirt);
      for (const [x, z] of [[-6.2, -5.5], [6.4, -2.5], [-6.3, 3.5], [6.1, 7.3], [-3.7, 7.5], [3.8, -7.3]]) {
        addFlowerPatch(street, x, z, 14);
        addPlant(x + 0.75, z + 0.25, '#4a7e4c', street, 0.5);
      }

      const party = levelGroups[3];
      addGroundAndPath(party, levelPalettes[3], 12);
      const danceFloor = new THREE.Mesh(new THREE.PlaneGeometry(15, 10), new THREE.MeshStandardMaterial({ color: '#a77d85', roughness: 0.72 }));
      danceFloor.rotation.x = -Math.PI / 2;
      danceFloor.position.set(0, 0.03, -0.8);
      party.add(danceFloor);
      const tableTop = new THREE.Mesh(new THREE.BoxGeometry(5.2, 0.28, 1.4), new THREE.MeshStandardMaterial({ color: '#f2d9a5', roughness: 0.7 }));
      tableTop.position.set(0, 1.18, -5.3);
      party.add(tableTop);
      for (const x of [-2.2, 2.2]) {
        const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.11, 1.15, 7), new THREE.MeshStandardMaterial({ color: '#76513e', roughness: 0.9 }));
        leg.position.set(x, 0.58, -5.3);
        party.add(leg);
      }
      const cake = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.62, 0.65, 12), new THREE.MeshStandardMaterial({ color: '#f6e8d1', roughness: 0.55 }));
      cake.position.set(0, 1.63, -5.3);
      party.add(cake);
      const cakeTop = new THREE.Mesh(new THREE.CylinderGeometry(0.54, 0.54, 0.13, 12), new THREE.MeshStandardMaterial({ color: '#dc8e9b', roughness: 0.5 }));
      cakeTop.position.set(0, 2, -5.3);
      party.add(cakeTop);
      const balloonColors = ['#ed6f75', '#f2c64f', '#6bb5a0', '#8e75bd', '#65a3d8', '#f28e4b', '#e5a5bf', '#9cba57'];
      balloonColors.forEach((color, index) => {
        const side = index % 2 ? 1 : -1;
        addPartyBalloon(party, side * (3.4 + (index % 3) * 0.65), 4.2 + (index % 3) * 0.38, -3.8 + Math.floor(index / 2) * 1.7, color, index);
      });
      for (let index = 0; index < 7; index += 1) {
        const pennant = new THREE.Mesh(new THREE.ConeGeometry(0.24, 0.46, 3), new THREE.MeshStandardMaterial({ color: balloonColors[index] }));
        pennant.rotation.z = Math.PI;
        pennant.position.set(-4.2 + index * 1.4, 4.9, -7.2);
        party.add(pennant);
      }
    }

    function addPedestrian(group, x, z, shirtColor) {
      const person = new THREE.Group();
      const skin = new THREE.MeshStandardMaterial({ color: '#e0b18a', roughness: 0.85 });
      const shirt = new THREE.MeshStandardMaterial({ color: shirtColor, roughness: 0.85 });
      const pants = new THREE.MeshStandardMaterial({ color: '#3d4549', roughness: 0.9 });
      const body = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.2, 0.62, 8), shirt);
      body.position.y = 0.95;
      person.add(body);
      const head = new THREE.Mesh(new THREE.SphereGeometry(0.17, 8, 7), skin);
      head.position.y = 1.42;
      person.add(head);
      for (const side of [-1, 1]) {
        const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.08, 0.48, 7), pants);
        leg.position.set(side * 0.1, 0.34, 0);
        person.add(leg);
        const arm = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.06, 0.52, 7), shirt);
        arm.position.set(side * 0.23, 0.96, 0);
        arm.rotation.z = side * -0.18;
        person.add(arm);
      }
      person.position.set(x, 0, z);
      person.rotation.y = x < 0 ? Math.PI / 2 : -Math.PI / 2;
      group.add(person);
    }

    buildLevelEnvironments();
    levelGroups.forEach((group, index) => { group.visible = index === 0; });

    function makeLabel(text, background = '#263d39') {
      const labelCanvas = document.createElement('canvas');
      labelCanvas.width = 512;
      labelCanvas.height = 192;
      const context = labelCanvas.getContext('2d');
      const draw = (labelText, fill) => {
        context.clearRect(0, 0, labelCanvas.width, labelCanvas.height);
        context.fillStyle = fill;
        context.beginPath();
        context.roundRect(8, 8, 496, 176, 30);
        context.fill();
        context.strokeStyle = '#f2d5a5';
        context.lineWidth = 8;
        context.stroke();
        context.fillStyle = '#43372a';
        context.textAlign = 'center';
        context.textBaseline = 'middle';
        const lines = labelText.split('\n');
        context.font = 'bold 42px Microsoft JhengHei, sans-serif';
        context.fillText(lines[0], 256, lines.length > 1 ? 62 : 96, 450);
        if (lines[1]) {
          context.font = 'bold 34px Microsoft JhengHei, sans-serif';
          context.fillText(lines[1], 256, 132, 450);
        }
        texture.needsUpdate = true;
      };
      const texture = new THREE.CanvasTexture(labelCanvas);
      texture.colorSpace = THREE.SRGBColorSpace;
      const sprite = new THREE.Sprite(new THREE.SpriteMaterial({ map: texture, transparent: true, depthTest: false }));
      sprite.scale.set(3.2, 1.2, 1);
      sprite.userData.setText = (labelText, fill = background) => draw(labelText, fill);
      draw(text, background);
      return sprite;
    }

    function makeGirl() {
      const girl = new THREE.Group();
      const skin = new THREE.MeshStandardMaterial({ color: '#f0c4a0', roughness: 0.82 });
      const sweater = new THREE.MeshStandardMaterial({ color: '#7656a7', roughness: 0.9 });
      const stripe = new THREE.MeshStandardMaterial({ color: '#f2eee5', roughness: 0.9 });
      const skirtMaterial = new THREE.MeshStandardMaterial({ color: '#25252b', roughness: 0.8 });
      const hairMaterial = new THREE.MeshStandardMaterial({ color: '#382a29', roughness: 0.95 });
      const dark = new THREE.MeshStandardMaterial({ color: '#31231f', roughness: 0.8 });

      const torso = new THREE.Mesh(new THREE.CylinderGeometry(0.35, 0.43, 0.78, 12), sweater);
      torso.position.y = 1.12;
      torso.castShadow = true;
      girl.add(torso);
      for (const y of [0.88, 1.04, 1.2, 1.36]) {
        const band = new THREE.Mesh(new THREE.CylinderGeometry(y < 1 ? 0.39 : 0.35, y < 1 ? 0.42 : 0.39, 0.055, 12), stripe);
        band.position.y = y;
        band.castShadow = true;
        girl.add(band);
      }

      const skirt = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.4, 0.42, 12), skirtMaterial);
      skirt.position.y = 0.57;
      skirt.castShadow = true;
      girl.add(skirt);
      const pants = new THREE.Group();
      for (const side of [-1, 1]) {
        const trouserLeg = new THREE.Mesh(new THREE.CylinderGeometry(0.145, 0.12, 0.64, 10), skirtMaterial);
        trouserLeg.position.set(side * 0.17, 0.26, 0);
        pants.add(trouserLeg);
      }
      pants.visible = false;
      girl.add(pants);
      const legJoints = [];
      for (const side of [-1, 1]) {
        const hip = new THREE.Group();
        hip.position.set(side * 0.17, 0.48, 0);
        const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.12, 0.46, 10), skin);
        leg.position.y = -0.22;
        leg.castShadow = true;
        hip.add(leg);
        const shoe = new THREE.Mesh(new THREE.SphereGeometry(0.16, 12, 8), dark);
        shoe.scale.set(1, 0.55, 1.45);
        shoe.position.set(0, -0.45, 0.1);
        shoe.castShadow = true;
        hip.add(shoe);
        girl.add(hip);
        legJoints.push(hip);
      }

      const head = new THREE.Mesh(new THREE.SphereGeometry(0.36, 16, 12), skin);
      head.position.y = 1.82;
      head.castShadow = true;
      girl.add(head);
      const hairCap = new THREE.Mesh(new THREE.SphereGeometry(0.38, 16, 12, 0, Math.PI * 2, 0, Math.PI * 0.62), hairMaterial);
      hairCap.position.set(0, 1.91, -0.015);
      hairCap.castShadow = true;
      girl.add(hairCap);
      for (const x of [-0.3, 0.3]) {
        const lock = new THREE.Mesh(new THREE.SphereGeometry(0.13, 10, 8), hairMaterial);
        lock.position.set(x, 1.78, -0.03);
        lock.scale.set(0.8, 1.45, 0.9);
        girl.add(lock);
        const eye = new THREE.Mesh(new THREE.SphereGeometry(0.035, 8, 8), dark);
        eye.position.set(x * 0.48, 1.84, 0.326);
        girl.add(eye);
      }
      const hairStyles = {};
      for (const style of ['ponytail', 'braids']) {
        const styleGroup = new THREE.Group();
        if (style === 'ponytail') {
          const tie = new THREE.Mesh(new THREE.SphereGeometry(0.11, 8, 6), dark);
          tie.position.set(0, 1.83, -0.31);
          styleGroup.add(tie);
          const tail = new THREE.Mesh(new THREE.CapsuleGeometry(0.12, 0.55, 4, 8), hairMaterial);
          tail.position.set(0.08, 1.48, -0.34);
          tail.rotation.x = -0.3;
          styleGroup.add(tail);
        } else {
          for (const side of [-1, 1]) {
            const braid = new THREE.Mesh(new THREE.CapsuleGeometry(0.085, 0.5, 4, 8), hairMaterial);
            braid.position.set(side * 0.34, 1.47, 0.02);
            styleGroup.add(braid);
            const tie = new THREE.Mesh(new THREE.SphereGeometry(0.09, 8, 6), dark);
            tie.position.set(side * 0.34, 1.18, 0.02);
            styleGroup.add(tie);
          }
        }
        styleGroup.visible = false;
        girl.add(styleGroup);
        hairStyles[style] = styleGroup;
      }

      const armJoints = [];
      for (const side of [-1, 1]) {
        const shoulder = new THREE.Group();
        shoulder.position.set(side * 0.36, 1.43, 0);
        const upperArm = new THREE.Mesh(new THREE.CapsuleGeometry(0.12, 0.34, 4, 8), sweater);
        upperArm.position.set(side * 0.06, -0.22, 0);
        upperArm.castShadow = true;
        shoulder.add(upperArm);
        const elbow = new THREE.Group();
        elbow.position.set(side * 0.12, -0.4, 0);
        const forearm = new THREE.Mesh(new THREE.CapsuleGeometry(0.105, 0.27, 4, 8), sweater);
        forearm.position.y = -0.16;
        forearm.castShadow = true;
        elbow.add(forearm);
        const cuff = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.1, 10), stripe);
        cuff.position.y = -0.34;
        elbow.add(cuff);
        shoulder.add(elbow);
        girl.add(shoulder);
        armJoints.push(shoulder);
      }
      girl.userData.walkJoints = { legJoints, armJoints };
      girl.userData.customize = ({ sweaterColor, bottomColor, hairstyle, bottom }) => {
        sweater.color.set(sweaterColor);
        skirtMaterial.color.set(bottomColor);
        skirt.visible = bottom === 'skirt';
        pants.visible = bottom === 'pants';
        Object.entries(hairStyles).forEach(([style, group]) => { group.visible = style === hairstyle; });
      };
      girl.position.set(0, 0, 6.4);
      scene.add(girl);
      return girl;
    }

    function makeOwl() {
      const owl = new THREE.Group();
      const feather = new THREE.MeshStandardMaterial({ color: '#b89262', roughness: 0.92 });
      const cream = new THREE.MeshStandardMaterial({ color: '#f1e4c9', roughness: 0.92 });
      const glasses = new THREE.MeshStandardMaterial({ color: '#343a3b', metalness: 0.58, roughness: 0.32 });
      const body = new THREE.Mesh(new THREE.SphereGeometry(0.46, 12, 10), feather);
      body.scale.set(0.83, 1.12, 0.72);
      body.position.y = 0.68;
      owl.add(body);
      const belly = new THREE.Mesh(new THREE.SphereGeometry(0.32, 12, 9), cream);
      belly.scale.set(0.9, 0.9, 0.35);
      belly.position.set(0, 0.56, 0.28);
      owl.add(belly);
      const head = new THREE.Mesh(new THREE.SphereGeometry(0.39, 12, 10), feather);
      head.position.y = 1.32;
      owl.add(head);
      for (const side of [-1, 1]) {
        const tuft = new THREE.Mesh(new THREE.ConeGeometry(0.12, 0.28, 6), feather);
        tuft.position.set(side * 0.23, 1.64, 0);
        tuft.rotation.z = side * -0.25;
        owl.add(tuft);
        const eyePatch = new THREE.Mesh(new THREE.SphereGeometry(0.18, 10, 8), cream);
        eyePatch.position.set(side * 0.15, 1.35, 0.29);
        owl.add(eyePatch);
        const eye = new THREE.Mesh(new THREE.SphereGeometry(0.075, 10, 8), new THREE.MeshStandardMaterial({ color: '#f8f2d9', roughness: 0.3 }));
        eye.position.set(side * 0.15, 1.35, 0.43);
        owl.add(eye);
        const pupil = new THREE.Mesh(new THREE.SphereGeometry(0.04, 8, 6), new THREE.MeshBasicMaterial({ color: '#1d2529' }));
        pupil.position.set(side * 0.15, 1.35, 0.49);
        owl.add(pupil);
        const rim = new THREE.Mesh(new THREE.TorusGeometry(0.15, 0.025, 6, 18), glasses);
        rim.position.set(side * 0.15, 1.35, 0.48);
        owl.add(rim);
        const wing = new THREE.Mesh(new THREE.SphereGeometry(0.22, 9, 7), feather);
        wing.position.set(side * 0.38, 0.72, -0.01);
        wing.scale.set(0.42, 1.15, 0.7);
        wing.rotation.z = side * -0.18;
        owl.add(wing);
        const foot = new THREE.Mesh(new THREE.ConeGeometry(0.1, 0.24, 5), new THREE.MeshStandardMaterial({ color: '#cd8243', roughness: 0.78 }));
        foot.position.set(side * 0.16, 0.08, 0.04);
        foot.rotation.x = Math.PI;
        owl.add(foot);
      }
      const bridge = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.045, 0.04), glasses);
      bridge.position.set(0, 1.35, 0.49);
      owl.add(bridge);
      const beak = new THREE.Mesh(new THREE.ConeGeometry(0.1, 0.24, 5), new THREE.MeshStandardMaterial({ color: '#d4873f', roughness: 0.72 }));
      beak.position.set(0, 1.18, 0.4);
      beak.rotation.x = Math.PI / 2;
      owl.add(beak);
      const badge = makeLabel('小鴞提示', '#f1dfbf');
      badge.scale.set(1.9, 0.7, 1);
      badge.position.set(0, 2.1, 0);
      owl.add(badge);
      owl.userData.wings = owl.children.filter((child) => child.geometry?.type === 'SphereGeometry' && child.position.y === 0.72);
      owl.traverse((object) => { if (object.isMesh) object.castShadow = true; });
      scene.add(owl);
      return owl;
    }

    function makeGecko(name, morph, position, palette) {
      const gecko = new THREE.Group();
      gecko.userData.name = name;
      gecko.userData.morph = morph;
      gecko.userData.questions = [];
      gecko.userData.expression = 'happy';
      const skinMaterial = new THREE.MeshStandardMaterial({ color: palette.body, roughness: 0.78 });
      const spotMaterial = new THREE.MeshStandardMaterial({ color: palette.spot, roughness: 0.84 });
      const bellyMaterial = new THREE.MeshStandardMaterial({ color: palette.belly, roughness: 0.9 });
      const eyeMaterial = new THREE.MeshStandardMaterial({ color: palette.eye, roughness: 0.3, emissive: palette.eye, emissiveIntensity: 0.15 });

      const body = new THREE.Mesh(new THREE.SphereGeometry(0.7, 16, 12), skinMaterial);
      body.scale.set(0.88, 0.55, 1.12);
      body.position.y = 0.52;
      body.castShadow = true;
      gecko.add(body);
      const belly = new THREE.Mesh(new THREE.SphereGeometry(0.57, 14, 10), bellyMaterial);
      belly.scale.set(0.85, 0.32, 1.08);
      belly.position.set(0, 0.34, 0.03);
      gecko.add(belly);

      const head = new THREE.Mesh(new THREE.SphereGeometry(0.44, 16, 12), skinMaterial);
      head.scale.set(1.15, 0.78, 0.92);
      head.position.set(0, 0.72, 0.77);
      head.castShadow = true;
      gecko.add(head);
      const snout = new THREE.Mesh(new THREE.SphereGeometry(0.25, 12, 8), skinMaterial);
      snout.scale.set(1.25, 0.58, 0.85);
      snout.position.set(0, 0.58, 1.06);
      gecko.add(snout);
      const smile = new THREE.Mesh(new THREE.TorusGeometry(0.13, 0.018, 6, 16, Math.PI), new THREE.MeshStandardMaterial({ color: '#694d43' }));
      smile.position.set(0, 0.49, 1.23);
      smile.rotation.z = Math.PI;
      gecko.add(smile);
      gecko.userData.smile = smile;

      const tailJoint = new THREE.Group();
      tailJoint.position.set(0, 0.48, -0.75);
      const tail = new THREE.Mesh(new THREE.ConeGeometry(0.34, 1.35, 10), skinMaterial);
      tail.rotation.x = -Math.PI / 2;
      tail.position.z = -0.58;
      tail.scale.set(1, 1, 0.7);
      tail.castShadow = true;
      tailJoint.add(tail);
      gecko.add(tailJoint);
      gecko.userData.tailJoint = tailJoint;

      for (const x of [-0.3, 0.3]) {
        const eye = new THREE.Mesh(new THREE.SphereGeometry(0.13, 12, 10), eyeMaterial);
        eye.scale.set(1, 0.9, 0.55);
        eye.position.set(x, 0.86, 0.92);
        gecko.add(eye);
        const pupil = new THREE.Mesh(new THREE.SphereGeometry(0.045, 8, 8), new THREE.MeshBasicMaterial({ color: '#211d1a' }));
        pupil.position.set(x, 0.86, 0.99);
        gecko.add(pupil);
      }
      const legJoints = [];
      for (const side of [-1, 1]) {
        for (const front of [-1, 1]) {
          const legJoint = new THREE.Group();
          const z = front > 0 ? 0.48 : -0.48;
          legJoint.position.set(side * 0.48, 0.32, z);
          const upperLeg = new THREE.Mesh(new THREE.SphereGeometry(0.2, 10, 8), skinMaterial);
          upperLeg.scale.set(1.25, 0.75, 1.35);
          upperLeg.position.x = side * 0.1;
          upperLeg.castShadow = true;
          legJoint.add(upperLeg);
          const foot = new THREE.Mesh(new THREE.SphereGeometry(0.14, 10, 8), skinMaterial);
          foot.scale.set(1.2, 0.65, 1.45);
          foot.position.set(side * 0.2, -0.04, front * 0.15);
          foot.castShadow = true;
          legJoint.add(foot);
          for (let toe = -1; toe <= 1; toe += 1) {
            const toeMesh = new THREE.Mesh(new THREE.SphereGeometry(0.065, 8, 6), skinMaterial);
            toeMesh.scale.set(1, 0.65, 1.45);
            toeMesh.position.set(side * (0.25 + toe * 0.09), -0.06, front * 0.27);
            legJoint.add(toeMesh);
          }
          gecko.add(legJoint);
          legJoints.push({ joint: legJoint, phase: (side * front) > 0 ? 0 : Math.PI, side, front });
        }
      }
      gecko.userData.legJoints = legJoints;

      for (const [x, z, size] of [[-0.42, -0.35, 0.12], [0, -0.42, 0.13], [0.4, -0.2, 0.11], [-0.32, 0.06, 0.1], [0.25, 0.12, 0.12], [0, 0.43, 0.09], [-0.16, 0.63, 0.08], [0.18, 0.62, 0.08]]) {
        const spot = new THREE.Mesh(new THREE.SphereGeometry(size, 8, 6), spotMaterial);
        spot.scale.set(1.1, 0.25, 1.2);
        spot.position.set(x, 0.81, z);
        gecko.add(spot);
      }
      const badge = makeLabel(`${name}\n還有 2 題`, '#f1dfbf');
      badge.position.set(0, 2.15, 0);
      gecko.add(badge);
      gecko.userData.badge = badge;
      gecko.userData.setExpression = (expression) => {
        gecko.userData.expression = expression;
        smile.scale.y = expression === 'sad' ? -1 : 1;
        gecko.userData.updateBadge();
      };
      gecko.userData.updateBadge = () => {
        const remaining = gecko.userData.questions.filter((question) => !question.done).length;
        gecko.userData.remaining = remaining;
        if (remaining === 0) {
          badge.userData.setText(`${name}\n已完成！`, '#d9edcf');
        } else {
          const background = gecko.userData.expression === 'sad' ? '#f5d6cd' : '#f1dfbf';
          badge.userData.setText(`${name}\n還有 ${remaining} 題`, background);
        }
      };
      gecko.position.copy(position);
      gecko.rotation.y = Math.PI;
      gecko.traverse((object) => {
        if (object.isMesh) object.castShadow = true;
      });
      scene.add(gecko);
      return gecko;
    }

    const player = makeGirl();
    const owlAdvisor = makeOwl();
    const geckos = [];
    const exits = [];
    const exitPositions = [new THREE.Vector3(0, 0, -8.2)];
    const archMaterial = new THREE.MeshStandardMaterial({ color: '#92836a', roughness: 1 });
    const portalMaterial = new THREE.MeshStandardMaterial({ color: '#f3c45c', emissive: '#e9a92e', emissiveIntensity: 1.1, metalness: 0.2, roughness: 0.3 });

    function createExit(position, index) {
      const exit = new THREE.Group();
      const portalRing = new THREE.Mesh(new THREE.TorusGeometry(0.72, 0.1, 10, 28), portalMaterial);
      portalRing.position.y = 1.05;
      exit.add(portalRing);
      const arch = new THREE.Mesh(new THREE.TorusGeometry(0.94, 0.18, 8, 28, Math.PI), archMaterial);
      arch.position.y = 1.22;
      exit.add(arch);
      for (const side of [-1, 1]) {
        const pillar = new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.21, 1.35, 8), archMaterial);
        pillar.position.set(side * 0.88, 0.67, 0);
        pillar.castShadow = true;
        exit.add(pillar);
      }
      const portal = new THREE.Mesh(new THREE.CircleGeometry(0.61, 28), new THREE.MeshBasicMaterial({ color: '#89dfd1', transparent: true, opacity: 0.62, side: THREE.DoubleSide }));
      portal.position.y = 1.05;
      exit.add(portal);
      const label = makeLabel('出口', '#8e6530');
      label.scale.set(2, 0.72, 1);
      label.position.y = 2.2;
      exit.add(label);
      exit.position.copy(position);
      exit.userData.ring = portalRing;
      scene.add(exit);
      return exit;
    }

    exitPositions.forEach((position, index) => exits.push(createExit(position, index)));

    const questions = [];
    const keys = new Set();
    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();
    const floorPlane = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0);
    let destination = null;
    let currentLevel = 0;
    let isCelebrating = false;
    let activeQuestion = null;
    let activeGecko = null;
    let answerLocked = false;
    let answeredCorrectly = 0;
    let score = 0;
    let isGameStarted = false;
    let isQuizOpen = false;
    let previousTime = 0;
    let confettiParticles = [];
    let interactionLocks = new Set();

    const ui = {
      start: document.getElementById('start-screen'),
      end: document.getElementById('end-screen'),
      hud: document.getElementById('hud'),
      guide: document.getElementById('guide-bar'),
      controls: document.getElementById('mobile-controls'),
      owlMessage: document.getElementById('owl-message'),
      quiz: document.getElementById('quiz-modal'),
      progress: document.getElementById('progress-text'),
      score: document.getElementById('score-text'),
      target: document.getElementById('target-text'),
      geckoName: document.getElementById('gecko-name'),
      question: document.getElementById('question-text'),
      options: document.getElementById('options-container'),
      hint: document.getElementById('hint-box'),
      feedback: document.getElementById('feedback-msg')
    };

    function parseCSVLine(line) {
      const columns = [];
      let value = '';
      let quoted = false;
      for (let index = 0; index < line.length; index += 1) {
        const character = line[index];
        if (character === '"' && line[index + 1] === '"' && quoted) {
          value += '"';
          index += 1;
        } else if (character === '"') {
          quoted = !quoted;
        } else if (character === ',' && !quoted) {
          columns.push(value.trim());
          value = '';
        } else {
          value += character;
        }
      }
      columns.push(value.trim());
      return columns;
    }

    async function loadQuestions() {
      try {
        const response = await fetch('./data/questions.csv');
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        const lines = (await response.text()).replace(/^\uFEFF/, '').trim().split(/\r?\n/).filter(Boolean);
        const parsed = lines.slice(1).map((line, index) => {
          const columns = parseCSVLine(line);
          return {
            id: index + 1,
            question: columns[0],
            options: { A: columns[1], B: columns[2], C: columns[3], D: columns[4] },
            answer: columns[5],
            hint: columns[6] || '想想守宮的生活習性與安全需求。',
            done: false
          };
        }).filter((question) => question.question && question.options.A && question.options.B && question.options.C && question.options.D);
        if (parsed.length !== 14) throw new Error('題庫需要剛好 14 題且每題有四個選項');
        questions.push(...parsed);
      } catch (error) {
        console.warn('題庫讀取失敗，使用內建題庫：', error);
        questions.push(...FALLBACK_QUESTIONS.map((question, index) => ({ ...question, id: index + 1, options: { ...question.options }, done: false })));
      }
    }

    function setupGeckos() {
      geckos.push(
        makeGecko('① 超級雪花守宮', 'super_snow', new THREE.Vector3(-4.8, 0, 1.1), { body: '#ece9e1', belly: '#fff8ec', spot: '#424047', eye: '#222027' }),
        makeGecko('② 川普白化守宮', 'tremper_albino', new THREE.Vector3(4.8, 0, 1.1), { body: '#e4b17b', belly: '#f6dfbd', spot: '#b86b4b', eye: '#c76a4b' }),
        makeGecko('③ 惡魔白酒守宮', 'diablo_blanco', new THREE.Vector3(-4.8, 0, 1.1), { body: '#f1eadb', belly: '#fff9ec', spot: '#e6ae9e', eye: '#cc4e4e' }),
        makeGecko('④ 土匪守宮', 'bandit', new THREE.Vector3(4.8, 0, 1.1), { body: '#e3b94f', belly: '#f8e6b1', spot: '#3e332b', eye: '#b96b34' }),
        makeGecko('⑤ 黑夜守宮', 'black_night', new THREE.Vector3(-3.8, 0, 1.6), { body: '#252323', belly: '#49413a', spot: '#111111', eye: '#a65b3b' }),
        makeGecko('⑥ 暮光守宮', 'twilight', new THREE.Vector3(0, 0, 2.2), { body: '#c8b7a3', belly: '#eee1d0', spot: '#7e6a56', eye: '#8b6550' }),
        makeGecko('⑦ 金斑守宮', 'golden', new THREE.Vector3(3.8, 0, 1.6), { body: '#d8b653', belly: '#f7e7b0', spot: '#75563a', eye: '#8e5938' })
      );
      const shuffledQuestions = [...questions];
      for (let index = shuffledQuestions.length - 1; index > 0; index -= 1) {
        const swapIndex = Math.floor(Math.random() * (index + 1));
        [shuffledQuestions[index], shuffledQuestions[swapIndex]] = [shuffledQuestions[swapIndex], shuffledQuestions[index]];
      }
      geckos.forEach((gecko, index) => {
        gecko.userData.questions = shuffledQuestions.slice(index * 2, index * 2 + 2);
        gecko.userData.level = index < 2 ? 0 : index < 4 ? 1 : 2;
        gecko.visible = gecko.userData.level === currentLevel;
        gecko.userData.updateBadge();
      });
    }

    function updateHUD() {
      ui.progress.textContent = `${answeredCorrectly} / ${questions.length}`;
      ui.score.textContent = String(score);
      const stageName = ['沙漠', '雨林', '街道', '派對'][currentLevel];
      ui.target.textContent = answeredCorrectly === questions.length
        ? currentLevel === 3 ? '派對時間！' : '所有題目完成，前往唯一出口'
        : currentLevel < 3 ? `第 ${currentLevel + 1} 關 ${stageName}：完成本關守宮題目` : '恭喜抵達派對場景';
      geckos.forEach((gecko) => gecko.userData.updateBadge());
    }

    function currentStageComplete() {
      return geckos
        .filter((gecko) => gecko.userData.level === currentLevel)
        .every((gecko) => gecko.userData.remaining === 0);
    }

    function enterNextLevel() {
      currentLevel = Math.min(currentLevel + 1, 3);
      levelGroups.forEach((group, index) => { group.visible = index === currentLevel; });
      geckos.forEach((gecko) => { gecko.visible = gecko.userData.level === currentLevel; });
      player.position.set(0, 0, 7.2);
      player.rotation.y = 0;
      destination = null;
      keys.clear();
      scene.background.set(levelPalettes[currentLevel].sky);
      scene.fog.color.set(levelPalettes[currentLevel].fog);
      updateHUD();
      if (currentLevel === 3) finishGame();
    }

    function showAdvisorHint() {
      const levelHints = [
        '沙漠路線在前方。先靠近兩位守宮完成各自的兩道題，再走向唯一出口。',
        '雨林裡有兩位守宮等你；記得每位都要答對兩題，湖邊也要小心慢行。',
        '街道關還有三位守宮。完成六道題後，沿路前往唯一出口就能抵達派對。',
        '抵達派對了！五位守宮正在等你，一起慶祝完成冒險！'
      ];
      const hint = activeQuestion?.hint || levelHints[currentLevel];
      ui.owlMessage.textContent = `🦉 小鴞提示：${hint}`;
      ui.owlMessage.style.display = 'block';
      window.clearTimeout(showAdvisorHint.timeout);
      showAdvisorHint.timeout = window.setTimeout(() => { ui.owlMessage.style.display = 'none'; }, 6500);
      if (activeQuestion) {
        ui.hint.textContent = hint;
        ui.hint.style.display = 'block';
      }
    }

    function applyPlayerAppearance() {
      player.userData.customize({
        sweaterColor: document.getElementById('sweater-color').value,
        bottomColor: document.getElementById('bottom-color').value,
        hairstyle: document.getElementById('hairstyle').value,
        bottom: document.getElementById('bottom-style').value
      });
    }

    function useExit() {
      if (!currentStageComplete()) {
        ui.target.textContent = '先完成本關所有守宮的兩道題目';
        return;
      }
      if (currentLevel < 3) {
        enterNextLevel();
      }
    }

    function showQuestion(gecko) {
      const question = gecko.userData.questions.find((item) => !item.done);
      if (!question) {
        interactionLocks.add(gecko);
        ui.target.textContent = '這位守宮的題目已完成';
        return;
      }
      activeGecko = gecko;
      activeQuestion = question;
      answerLocked = false;
      isQuizOpen = true;
      destination = null;
      keys.clear();
      ui.geckoName.textContent = `${gecko.userData.name} 提問中`;
      ui.question.textContent = question.question;
      ui.hint.style.display = 'none';
      ui.hint.textContent = question.hint;
      ui.feedback.textContent = '';
      ui.options.replaceChildren();
      for (const [key, text] of Object.entries(question.options)) {
        const button = document.createElement('button');
        button.className = 'option-btn';
        button.textContent = `${key}. ${text}`;
        button.addEventListener('click', () => answerQuestion(key, button));
        ui.options.append(button);
      }
      ui.quiz.style.display = 'flex';
    }

    function answerQuestion(answer, selectedButton) {
      if (!activeQuestion || !activeGecko || answerLocked) return;
      const correct = answer === activeQuestion.answer;
      if (correct) {
        answerLocked = true;
        const answeredGecko = activeGecko;
        activeQuestion.done = true;
        answeredCorrectly += 1;
        score += 10;
        answeredGecko.userData.setExpression('happy');
        selectedButton.style.borderColor = '#2c986a';
        selectedButton.style.background = '#e7f8ee';
        ui.feedback.style.color = '#16834f';
        ui.feedback.textContent = '答對了！照顧知識又多一分。';
        launchConfetti();
        ui.options.querySelectorAll('button').forEach((button) => { button.disabled = true; });
        updateHUD();
        window.setTimeout(() => {
          if (answeredGecko.userData.remaining > 0) {
            showQuestion(answeredGecko);
          } else {
            ui.quiz.style.display = 'none';
            isQuizOpen = false;
            interactionLocks.add(answeredGecko);
            activeQuestion = null;
            activeGecko = null;
            updateHUD();
          }
        }, 850);
      } else {
        activeGecko.userData.setExpression('sad');
        selectedButton.style.borderColor = '#d86868';
        selectedButton.style.background = '#fff0ef';
        ui.feedback.style.color = '#b83c45';
        ui.feedback.textContent = '再想一想，守宮有點失望，答對才能繼續喔。';
        window.setTimeout(() => activeGecko?.userData.setExpression('happy'), 1300);
      }
    }

    function launchConfetti(count = 90) {
      const colors = ['#ef6a62', '#f4c84b', '#4ab9a4', '#8265bd', '#f28ba8', '#4e9bd1'];
      for (let index = 0; index < count; index += 1) {
        confettiParticles.push({
          x: window.innerWidth * (0.25 + Math.random() * 0.5),
          y: -20 - Math.random() * window.innerHeight * 0.35,
          vx: (Math.random() - 0.5) * 5,
          vy: 2 + Math.random() * 5,
          size: 5 + Math.random() * 7,
          spin: Math.random() * Math.PI,
          color: colors[index % colors.length],
          life: 130 + Math.random() * 70
        });
      }
    }

    const confettiHost = document.createElement('div');
    confettiHost.style.cssText = 'position:fixed;inset:0;z-index:9;pointer-events:none';
    document.body.append(confettiHost);
    new p5((sketch) => {
      sketch.setup = () => {
        sketch.pixelDensity(Math.min(window.devicePixelRatio, 2));
        sketch.createCanvas(window.innerWidth, window.innerHeight);
        sketch.clear();
        sketch.noStroke();
      };
      sketch.draw = () => {
        sketch.clear();
        if (isCelebrating && sketch.frameCount % 7 === 0) launchConfetti(8);
        confettiParticles = confettiParticles.filter((particle) => particle.life > 0 && particle.y < window.innerHeight + 20);
        for (const particle of confettiParticles) {
          particle.x += particle.vx;
          particle.y += particle.vy;
          particle.vy += 0.035;
          particle.spin += 0.08;
          particle.life -= 1;
          sketch.push();
          sketch.translate(particle.x, particle.y);
          sketch.rotate(particle.spin);
          sketch.fill(particle.color);
          sketch.rectMode(sketch.CENTER);
          sketch.rect(0, 0, particle.size, particle.size * 0.62);
          sketch.pop();
        }
      };
      sketch.windowResized = () => sketch.resizeCanvas(window.innerWidth, window.innerHeight);
    }, confettiHost);

    function movePlayer(delta) {
      if (isQuizOpen || !isGameStarted) return;
      const turn = (keys.has('ArrowRight') ? 1 : 0) - (keys.has('ArrowLeft') ? 1 : 0);
      const drive = (keys.has('ArrowUp') ? 1 : 0) - (keys.has('ArrowDown') ? 1 : 0);
      if (turn || drive) destination = null;
      player.rotation.y += turn * 2.5 * delta;
      if (drive) {
        player.position.x += Math.sin(player.rotation.y) * drive * 3.5 * delta;
        player.position.z += Math.cos(player.rotation.y) * drive * 3.5 * delta;
      } else if (destination) {
        const dx = destination.x - player.position.x;
        const dz = destination.z - player.position.z;
        const distance = Math.hypot(dx, dz);
        if (distance < 0.12) {
          destination = null;
        } else {
          player.rotation.y = Math.atan2(dx, dz);
          const step = Math.min(distance, 3.5 * delta);
          player.position.x += (dx / distance) * step;
          player.position.z += (dz / distance) * step;
        }
      }
      player.position.x = THREE.MathUtils.clamp(player.position.x, -10.5, 10.5);
      player.position.z = THREE.MathUtils.clamp(player.position.z, -9.5, 9.5);

      for (const gecko of geckos) {
        if (gecko.userData.level !== currentLevel || !gecko.visible) continue;
        const distance = Math.hypot(player.position.x - gecko.position.x, player.position.z - gecko.position.z);
        if (gecko.userData.remaining === 0) {
          interactionLocks.add(gecko);
          continue;
        }
        if (distance > 2.5) interactionLocks.delete(gecko);
        if (distance < 1.9 && !interactionLocks.has(gecko) && !isQuizOpen) {
          showQuestion(gecko);
          break;
        }
      }
      for (const exit of exits) {
        const distance = Math.hypot(player.position.x - exit.position.x, player.position.z - exit.position.z);
        if (distance < 1.1) {
          useExit();
          break;
        }
      }
    }

    function finishGame() {
      isGameStarted = false;
      isCelebrating = true;
      currentLevel = 3;
      levelGroups.forEach((group, index) => { group.visible = index === 3; });
      exits.forEach((exit) => { exit.visible = false; });
      geckos.forEach((gecko) => { gecko.visible = false; });
      [0, 1, 2, 3, 4].forEach((geckoIndex, index) => {
        const gecko = geckos[geckoIndex];
        gecko.visible = true;
        gecko.position.set((index - 2) * 1.9, 0, -1.7);
        gecko.userData.badge.visible = false;
      });
      player.position.set(0, 0, 4.5);
      player.rotation.y = Math.PI;
      ui.end.classList.add('celebration-screen');
      ui.hud.style.display = 'none';
      ui.guide.style.display = 'none';
      ui.controls.style.display = 'none';
      ui.owlMessage.style.display = 'none';
      document.getElementById('end-title').textContent = '🎉 恭喜通關！ 🎉';
      document.getElementById('end-desc').textContent = `五隻守宮歡呼恭喜你完成三個冒險場景與 ${questions.length} 道照護題！最終得分：${score} 分。`;
      ui.end.style.display = 'flex';
      launchConfetti();
      launchConfetti();
    }

    function onPointerDown(event) {
      if (!isGameStarted || isQuizOpen || event.target.closest('button, #quiz-modal, .overlay-screen')) return;
      pointer.x = (event.clientX / window.innerWidth) * 2 - 1;
      pointer.y = -(event.clientY / window.innerHeight) * 2 + 1;
      raycaster.setFromCamera(pointer, camera);
      const target = new THREE.Vector3();
      if (raycaster.ray.intersectPlane(floorPlane, target)) {
        destination = new THREE.Vector3(
          THREE.MathUtils.clamp(target.x, -10.5, 10.5),
          0,
          THREE.MathUtils.clamp(target.z, -9.5, 9.5)
        );
      }
    }

    function animate(time) {
      requestAnimationFrame(animate);
      const delta = Math.min((time - previousTime) / 1000 || 0, 0.04);
      previousTime = time;
      movePlayer(delta);
      const pulse = 1 + Math.sin(time * 0.003) * 0.06;
      exits.forEach((exit) => exit.userData.ring.scale.setScalar(pulse));
      const walking = isGameStarted && !isQuizOpen && (Boolean(destination) || keys.size > 0);
      const stride = walking ? Math.sin(time * 0.012) : 0;
      const joints = player.userData.walkJoints;
      joints.legJoints.forEach((joint, index) => {
        joint.rotation.x = stride * (index === 0 ? 0.65 : -0.65);
      });
      joints.armJoints.forEach((joint, index) => {
        joint.rotation.x = isCelebrating ? -0.9 + Math.sin(time * 0.012) * 0.25 : stride * (index === 0 ? -0.45 : 0.45);
        joint.rotation.z = (index === 0 ? 1 : -1) * (walking ? 0.08 : 0);
      });
      player.position.y = walking ? Math.abs(stride) * 0.045 : 0;
      const owlOffset = new THREE.Vector3(1.25, 0, -1.15).applyAxisAngle(new THREE.Vector3(0, 1, 0), player.rotation.y);
      owlAdvisor.position.set(player.position.x + owlOffset.x, 0.22 + Math.sin(time * 0.004) * 0.08, player.position.z + owlOffset.z);
      owlAdvisor.rotation.y = player.rotation.y;
      owlAdvisor.userData.wings.forEach((wing, index) => {
        wing.rotation.z = (index === 0 ? 1 : -1) * Math.sin(time * 0.006) * 0.1;
      });
      partyBalloons.forEach((balloon) => {
        balloon.position.y = balloon.userData.baseY + Math.sin(time * 0.0025 + balloon.userData.floatOffset) * 0.14;
      });
      for (const gecko of geckos) {
        if (!gecko.visible) continue;
        const dx = player.position.x - gecko.position.x;
        const dz = player.position.z - gecko.position.z;
        gecko.rotation.y = Math.atan2(dx, dz);
        gecko.position.y = isCelebrating
          ? 0.07 + Math.abs(Math.sin(time * 0.009 + gecko.position.x)) * 0.15
          : Math.sin(time * 0.002 + gecko.position.x) * 0.025;
        gecko.userData.legJoints.forEach(({ joint, phase, side, front }) => {
          if (isCelebrating && front > 0) {
            joint.rotation.x = -1.05 + Math.sin(time * 0.014 + phase) * 0.42;
            joint.rotation.z = -side * (0.45 + Math.sin(time * 0.014 + phase) * 0.22);
          } else {
            joint.rotation.x = 0;
            joint.rotation.z = 0;
            joint.rotation.y = Math.sin(time * 0.003 + phase + gecko.position.z) * 0.16;
          }
        });
        gecko.userData.tailJoint.rotation.y = Math.sin(time * 0.002 + gecko.position.x) * 0.18;
      }
      camera.position.x += (player.position.x * 0.28 - camera.position.x) * 0.035;
      camera.position.z += ((player.position.z + 11) - camera.position.z) * 0.025;
      camera.lookAt(player.position.x * 0.2, 0, player.position.z * 0.2);
      renderer.render(scene, camera);
    }

    for (const input of document.querySelectorAll('#sweater-color, #bottom-color, #hairstyle, #bottom-style')) {
      input.addEventListener('input', applyPlayerAppearance);
      input.addEventListener('change', applyPlayerAppearance);
    }
    applyPlayerAppearance();

    document.getElementById('owl-help-btn').addEventListener('click', showAdvisorHint);
    document.getElementById('hint-btn').addEventListener('click', showAdvisorHint);
    window.addEventListener('keydown', (event) => {
      if (event.key.toLowerCase() === 'h' && isGameStarted) showAdvisorHint();
    });

    document.getElementById('start-btn').addEventListener('click', async () => {
      ui.start.style.display = 'none';
      applyPlayerAppearance();
      if (!questions.length) {
        await loadQuestions();
        setupGeckos();
      }
      isGameStarted = true;
      updateHUD();
    });

    document.getElementById('restart-btn').addEventListener('click', () => window.location.reload());
    window.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('keydown', (event) => {
      if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(event.key)) {
        event.preventDefault();
        keys.add(event.key);
      }
    });
    window.addEventListener('keyup', (event) => keys.delete(event.key));
    window.addEventListener('blur', () => keys.clear());
    document.querySelectorAll('.dpad-btn').forEach((button) => {
      const key = button.dataset.key;
      button.addEventListener('pointerdown', (event) => { event.preventDefault(); keys.add(key); });
      for (const eventName of ['pointerup', 'pointerleave', 'pointercancel']) {
        button.addEventListener(eventName, () => keys.delete(key));
      }
    });
    window.addEventListener('resize', () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    });

    requestAnimationFrame(animate);