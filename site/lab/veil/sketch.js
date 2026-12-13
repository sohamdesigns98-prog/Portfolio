
// PROCEDURAL GROWTH ORGANISMS — Assignment 2 / p5.js instance mode
// Click near a seed to feed it. R restarts. Enter begins the experience.
new p5(p => {
  const SETTINGS = {
    maxCreatures: 8, veils: 5, rays: 260, segments: 18,
    length: 0.37, fan: 1.1, veilSpacing: 0.566, trail: 3,
    strandAlpha: 0.55, sheetAlpha: 0.085, tipAlpha: 0.65,
    sheetWidth: 10, frillSize: 0.08, billow: 0.16,
    strandStreak: 0.05, branchingLength: 0.055,
    foodPerClick: 4, maxWorms: 60, wormSpeed: 0.42,
    eatRadius: 0.055, foodEnergy: 0.26, foodGrowth: 0.24,
    energyStart: 0.62, energyDrain: 0.00017,
    growthSpeed: 0.0014, matureGrowth: 0.90,
    fertileEnergy: 0.80, matingCost: 0.30, matingRest: 220,
    contactRadius: 0.045, overlapMargin: 0.035, deathEnergy: 0.045, deathFrames: 200,
    maxSpeed: 0.85, waterForce: 0.007, swimForce: 0.017,
    foodForce: 0.025, mateForce: 0.032, separation: 0.035,
    colourMutation: 0.12, geneMutation: 0.09
  };
  const PHI = (1 + Math.sqrt(5)) / 2;
  const GOLDEN_ANGLE = Math.PI * (3 - Math.sqrt(5));
  const COLOURS = {
    BLUE:[61,133,255], CYAN:[0,215,255], MINT:[68,245,201],
    VIOLET:[170,101,255], PINK:[255,63,173], WHITE:[231,250,255]
  };
  const PALETTES = [
    ['OCEAN','BLUE','CYAN','MINT'],
    ['BLOOM','VIOLET','PINK','WHITE'],
    ['ORCHID','BLUE','VIOLET','PINK'],
    ['ELECTRIC','VIOLET','CYAN','WHITE'],
    ['AURORA','CYAN','MINT','VIOLET'],
    ['IRIS','BLUE','PINK','WHITE']
  ];
  const NOTES = [0,2,4,7,9,12,9,7,4,2];
  let colony = [], worms = [], particles = [], frame = 0, nextId = 0;
  let births = 0, canvasSize = 1, context, audio, noteIndex = 0;
  let showingIntro = true;
  let branchTrees = [];

  // WORLD SETUP
  p.setup = () => {
    p.createCanvas(p.windowWidth, p.windowHeight);
    p.pixelDensity(1); canvasSize = Math.min(p.width, p.height); context = p.drawingContext;
    p.noiseSeed(1618);
    p.randomSeed(1618); branchTrees = Array.from({length:SETTINGS.veils*SETTINGS.rays}, () => {
      const tree=[]; makeBranches(tree,-1,0,1,1);
      return tree;
    }); restart();
  };

  function restart() {
    colony = []; worms = []; particles = []; frame = nextId = births = 0;
    colony.push(createOrganism(p.width*0.32, p.height*0.55, 0));
    colony.push(createOrganism(p.width*0.68, p.height*0.45, 1));
  }

  // Offspring combine their parents' traits.
  function createOrganism(x, y, paletteIndex, parents = null) {
    const genes = {
      length:p.random(0.90,1.10), spread:p.random(0.90,1.10),
      branches:p.random(0.65,0.95), rhythm:p.random(0.9,1.1)
    };
    if (parents) for (const trait of Object.keys(genes)) {
      const average = (parents[0].genes[trait] + parents[1].genes[trait])/2;
      genes[trait] = p.constrain(average+p.random(-SETTINGS.geneMutation,SETTINGS.geneMutation),0.7,1.3);
    }
    const trio = PALETTES[paletteIndex].slice(1).map(name => COLOURS[name]);
    const bands = Array.from({length:7}, (_,i) => {
      const position = i/3, first = Math.min(1,Math.floor(position));
      return trio[first].map((value,k) => p.lerp(value,trio[first+1][k],position-first));
    });
    return {
      id:nextId++, x,y, vx:0, vy:0, heading:p.random(p.TWO_PI),
      phase:p.random(p.TWO_PI), paletteIndex,bands,genes,
      energy:SETTINGS.energyStart, growth:0, growthTarget:0,
      age:0, cooldown:260, dying:false, deathAge:0,
      flash:0, history:[]
    };
  }

  function ease(value) {
    const t = p.constrain(value,0,1);
    return t*t*(3-2*t);
  }

  function rgba(colour, alpha) {
    return `rgba(${colour.map(v=>Math.round(v)).join(',')},${p.constrain(alpha,0,1)})`;
  }

  function canMate(organism) {
    return !organism.dying && organism.cooldown<=0 &&
      organism.energy>=SETTINGS.fertileEnergy && organism.growth>=SETTINGS.matureGrowth;
  }

  function nearestFood(organism) {
    let best = null, bestGap = Infinity;
    for (const worm of worms) {
      const gap = Math.hypot(worm.x-organism.x,worm.y-organism.y);
      if (gap<bestGap) {best=worm;bestGap=gap;}
    }
    return best;
  }

  function visibleRadius(organism) {
    const stage=p.constrain((organism.growth-0.025)/0.56,0,1);
    return 6+canvasSize*SETTINGS.length*organism.genes.length*(0.79*stage);
  }

  function comfortableDistance(a,b) {
    return visibleRadius(a)+visibleRadius(b)+canvasSize*SETTINGS.overlapMargin;
  }

  function nearestMate(organism) {
    let best = null, bestGap = Infinity;
    for (const other of colony) {
      if (other===organism || !canMate(other)) continue;
      const gap = Math.hypot(other.x-organism.x,other.y-organism.y);
      if (gap<bestGap) {best=other;bestGap=gap;}
    }
    return best;
  }

  // MOVEMENT: slow swimming, feeding, and gradual growth
  function moveOrganisms() {
    for (const organism of colony) {
      organism.age++;
      if (organism.dying) {organism.deathAge++;continue;}
      const currentAngle = p.noise(organism.x*0.002,organism.y*0.002,frame*0.00025)*p.TWO_PI*2;
      const pulse = Math.pow(0.5+0.5*Math.cos(frame*0.018*organism.genes.rhythm+organism.phase),8);
      organism.vx += Math.cos(currentAngle)*SETTINGS.waterForce+Math.cos(organism.heading)*pulse*SETTINGS.swimForce;
      organism.vy += Math.sin(currentAngle)*SETTINGS.waterForce+Math.sin(organism.heading)*pulse*SETTINGS.swimForce;

      const mate = canMate(organism) ? nearestMate(organism) : null;
      const target = mate || nearestFood(organism);
      if (target) {
        const dx=target.x-organism.x,dy=target.y-organism.y;
        const gap=Math.max(1,Math.hypot(dx,dy));
        const strength=mate?SETTINGS.mateForce:SETTINGS.foodForce;
        if (!mate || gap>comfortableDistance(organism,mate)) {
          organism.vx+=dx/gap*strength;organism.vy+=dy/gap*strength;
        }
      }

      for (const other of colony) {
        if (other===organism || other.dying) continue;
        const dx=other.x-organism.x,dy=other.y-organism.y;
        const gap=Math.max(1,Math.hypot(dx,dy));
        const minGap=comfortableDistance(organism,other);
        if (gap<minGap+canvasSize*0.05) {
          const force=SETTINGS.separation*p.constrain((minGap+canvasSize*0.05-gap)/(canvasSize*0.05),0,1);
          organism.vx-=dx/gap*force; organism.vy-=dy/gap*force;
        }
      }

      const margin=canvasSize*0.12;
      if (organism.x<margin) organism.vx+=0.025;
      if (organism.x>p.width-margin) organism.vx-=0.025;
      if (organism.y<margin) organism.vy+=0.025;
      if (organism.y>p.height-margin) organism.vy-=0.025;
      organism.vx*=0.975;organism.vy*=0.975;

      const speed=Math.hypot(organism.vx,organism.vy);
      if (speed>SETTINGS.maxSpeed) {
        organism.vx*=SETTINGS.maxSpeed/speed;
        organism.vy*=SETTINGS.maxSpeed/speed;
      }
      organism.x+=organism.vx;organism.y+=organism.vy;

      if (speed>0.015) {
        const desired=Math.atan2(organism.vy,organism.vx);
        organism.heading+=Math.atan2(
          Math.sin(desired-organism.heading),
          Math.cos(desired-organism.heading)
        )*0.035;
      }

      // Previous positions make the veils trail behind the core.
      organism.history.push({x:organism.x,y:organism.y,h:organism.heading});
      if (organism.history.length>SETTINGS.segments*SETTINGS.trail+1) organism.history.shift();

      organism.energy=Math.max(0,organism.energy-SETTINGS.energyDrain-speed*0.000008);
      organism.cooldown--;organism.flash*=0.95;

      // Feeding unlocks growth, which appears gradually.
      const available=organism.growthTarget-organism.growth;
      if (available>0) organism.growth+=Math.min(
        available,SETTINGS.growthSpeed*(0.2+0.8*organism.energy)
      );
      if (organism.energy<=SETTINGS.deathEnergy) beginDeath(organism);
    }
  }

  // Avoid overlap by considering the visible veils.
  function separateOrganisms() {
    for (let i=0;i<colony.length;i++) for (let j=i+1;j<colony.length;j++) {
      const a=colony[i],b=colony[j];
      if (a.dying||b.dying) continue;
      let dx=b.x-a.x,dy=b.y-a.y,dist=Math.hypot(dx,dy);
      if (dist<0.001) {dx=1;dy=0;dist=1;}

      const needed=comfortableDistance(a,b);
      if (dist>=needed) continue;

      const shift=Math.min(1.8,(needed-dist)*0.5);
      const nx=dx/dist,ny=dy/dist;
      a.x-=nx*shift;a.y-=ny*shift;
      b.x+=nx*shift;b.y+=ny*shift;

      const va=a.vx*nx+a.vy*ny,vb=b.vx*nx+b.vy*ny;
      if (va>0) {a.vx-=nx*va;a.vy-=ny*va;}
      if (vb<0) {b.vx-=nx*vb;b.vy-=ny*vb;}

      for (const organism of [a,b]) {
        organism.x=p.constrain(organism.x,12,p.width-12);
        organism.y=p.constrain(organism.y,12,p.height-12);
        if (organism.history.length) {
          Object.assign(organism.history[organism.history.length-1],{
            x:organism.x,y:organism.y
          });
        }
      }
    }
  }

  // Place newborns where existing veils leave enough space.
  function findBirthPosition(a,b) {
    const cx=(a.x+b.x)/2,cy=(a.y+b.y)/2;
    let best={x:cx,y:cy},score=-Infinity;
    const living=colony.filter(organism=>!organism.dying);

    for (let i=0;i<40;i++) {
      const ang=(i%20)*p.TWO_PI/20;
      const dist=canvasSize*(i<20?0.35:0.48);
      const x=p.constrain(cx+Math.cos(ang)*dist,20,p.width-20);
      const y=p.constrain(cy+Math.sin(ang)*dist,20,p.height-20);
      let clearance=Infinity;

      for (const other of living) {
        clearance=Math.min(clearance,
          Math.hypot(x-other.x,y-other.y)-visibleRadius(other)
        );
      }
      if (clearance>score) {score=clearance;best={x,y};}
    }
    return score>canvasSize*SETTINGS.overlapMargin+12?best:null;
  }

  // ECOSYSTEM: feeding, reproduction, and death
  function updateWormsAndFeeding() {
    for (const worm of worms) {
      worm.heading+=Math.sin(frame*0.045+worm.phase)*0.025;
      worm.x=(worm.x+Math.cos(worm.heading)*worm.speed+p.width)%p.width;
      worm.y=(worm.y+Math.sin(worm.heading)*worm.speed+p.height)%p.height;
    }

    for (const organism of colony) {
      if (organism.dying) continue;
      for (let i=worms.length-1;i>=0;i--) {
        const gap=Math.hypot(worms[i].x-organism.x,worms[i].y-organism.y);
        if (gap>canvasSize*SETTINGS.eatRadius) continue;
        worms.splice(i,1);
        organism.energy=Math.min(1,organism.energy+SETTINGS.foodEnergy);
        organism.growthTarget=Math.min(1,organism.growthTarget+SETTINGS.foodGrowth);
        organism.flash=1;
        playChime(0.4);
      }
    }
  }

  // Mature organisms reproduce near their visible edges.
  function reproduce() {
    const existing=colony.length;
    for (let i=0;i<existing;i++) for (let j=i+1;j<existing;j++) {
      const a=colony[i],b=colony[j];
      if (!canMate(a)||!canMate(b)||colony.length>=SETTINGS.maxCreatures) continue;

      const gap=Math.hypot(a.x-b.x,a.y-b.y);
      const distanceFromEdge=gap-comfortableDistance(a,b);
      if (distanceFromEdge>canvasSize*SETTINGS.contactRadius) continue;

      const birth=findBirthPosition(a,b);
      if (!birth) continue;

      a.energy-=SETTINGS.matingCost;
      b.energy-=SETTINGS.matingCost;
      a.cooldown=b.cooldown=SETTINGS.matingRest;
      a.flash=b.flash=1;

      // Introduce missing palettes before repeating colours.
      const used=new Set(
        colony.filter(organism=>!organism.dying).map(organism=>organism.paletteIndex)
      );
      const missing=PALETTES.map((_,i)=>i).filter(i=>!used.has(i));
      let paletteIndex;

      if (missing.length) paletteIndex=p.random(missing);
      else if (p.random()<SETTINGS.colourMutation) {
        paletteIndex=Math.floor(p.random(PALETTES.length));
      } else {
        paletteIndex=p.random()<0.5?a.paletteIndex:b.paletteIndex;
      }

      colony.push(createOrganism(birth.x,birth.y,paletteIndex,[a,b]));
      births++;
      playChime(1);
    }
  }

  function beginDeath(organism) {
    if (organism.dying) return;
    organism.dying=true;
    organism.deathAge=0;
    for (let i=0;i<65;i++) addParticle(organism);
  }

  function addParticle(organism) {
    const angle=organism.heading+p.PI+p.random(-1.5,1.5);
    const radius=canvasSize*SETTINGS.length*organism.genes.length*
      organism.growth*p.random(0.05,0.9);

    particles.push({
      x:organism.x+Math.cos(angle)*radius,
      y:organism.y+Math.sin(angle)*radius,
      vx:p.random(-0.5,0.5),vy:p.random(-0.5,0.5),
      age:0,life:p.random(55,130),size:p.random(0.5,1.6),
      colour:organism.bands[Math.floor(p.random(7))]
    });
  }

  function updateParticles() {
    for (const organism of colony) {
      if (organism.dying && organism.deathAge<SETTINGS.deathFrames && frame%4===0) {
        for (let i=0;i<2;i++) addParticle(organism);
      }
    }
    for (const particle of particles) {
      particle.x+=particle.vx;
      particle.y+=particle.vy;
      particle.vx*=0.99;
      particle.vy*=0.99;
      particle.age++;
    }
    particles=particles.filter(d=>d.age<d.life);
    colony=colony.filter(
      organism=>!organism.dying||organism.deathAge<SETTINGS.deathFrames
    );
  }

  // Precompute recursive branches once at startup.
  function makeBranches(tree,parent,angle,length,level) {
    const children=p.random()<0.5?2:3;
    for (let child=0;child<children;child++) {
      const direction=angle+(child-(children-1)/2)*0.4/level+p.random(-0.1,0.1);
      const size=length*p.random(0.75,1.25);
      tree.push([parent,direction,size,level]);
      const index=tree.length-1;
      if (level<3 && p.random()>0.45) {
        makeBranches(tree,index,direction,size/PHI,level+1);
      }
    }
  }

  function drawCells(organism,alpha) {
    const cellCount=1+Math.floor(organism.growth*17);
    for (let i=0;i<cellCount;i++) {
      const fraction=i/17;
      const angle=i*GOLDEN_ANGLE+frame*0.002;
      const radius=canvasSize*0.013*Math.sqrt(fraction);
      const colour=organism.bands[Math.min(6,Math.floor(fraction*7))];

      context.fillStyle=rgba(colour,alpha*0.85);
      context.beginPath();
      context.arc(
        organism.x+Math.cos(angle)*radius,
        organism.y+Math.sin(angle)*radius,
        2.0+1.2*(1-fraction),0,p.TWO_PI
      );
      context.fill();
    }
  }

  // GEOMETRY: five feathery veils and seven colour bands
  function drawVeil(organism,veil,opacity) {
    const history=organism.history;
    if (!history.length) return;

    const stage=p.constrain((organism.growth-0.025-veil*0.075)/0.56,0,1);
    if (stage<=0) return;

    const rank=Math.ceil(veil/2),side=veil%2?1:-1;
    const center=Math.PI+side*rank*SETTINGS.veilSpacing;
    const length=SETTINGS.length*canvasSize*organism.genes.length*
      (0.83+0.17*organism.energy)*Math.pow(1/PHI,rank*0.5);
    const fan=SETTINGS.fan*organism.genes.spread;

    const paths=organism.bands.map(()=>new Path2D());
    const tips=new Path2D(),branches=new Path2D();
    const branchProgress=ease((stage-0.78)/0.22);

    for (let ray=0;ray<SETTINGS.rays;ray++) {
      const across=ray/(SETTINGS.rays-1)-0.5;
      const direction=center+across*fan;
      const edge=1+SETTINGS.frillSize*Math.cos(across*9*p.TWO_PI)+
        SETTINGS.frillSize/PHI*Math.cos(
          across*9*PHI*p.TWO_PI+frame*0.01
        )-1.4*across*across;

      // Staggered growth keeps the veil from appearing all at once.
      const spreadDelay=((ray*PHI)%1)*0.30;
      const growth=ease((stage-spreadDelay)/(1-spreadDelay));
      if (growth<=0) continue;

      const reach=growth*SETTINGS.segments;
      let previous=null,tipHeading=0;

      for (let segment=0;segment<=Math.ceil(reach);segment++) {
        const progress=segment/SETTINGS.segments;
        const old=history[Math.max(
          0,history.length-1-segment*SETTINGS.trail
        )];

        const wave=SETTINGS.billow*progress*Math.cos(
          frame*0.05-segment*0.45-ray*0.06+
          veil*GOLDEN_ANGLE+organism.phase
        );
        const angle=old.h+direction+wave;
        const radius=length*edge*progress;

        let point={
          x:old.x+Math.cos(angle)*radius,
          y:old.y+Math.sin(angle)*radius
        };

        if (segment>reach && previous) {
          const fraction=reach-(segment-1);
          point={
            x:p.lerp(previous.x,point.x,fraction),
            y:p.lerp(previous.y,point.y,fraction)
          };
        }

        if (previous) {
          const streak=SETTINGS.strandStreak*Math.cos(ray*GOLDEN_ANGLE*3);
          const band=Math.max(0,Math.min(
            6,Math.floor((progress+streak)*7)
          ));
          paths[band].moveTo(previous.x,previous.y);
          paths[band].lineTo(point.x,point.y);
          tipHeading=Math.atan2(
            point.y-previous.y,point.x-previous.x
          );
        }
        previous=point;
      }

      if (!previous || growth<0.999) continue;
      if (organism.dying && p.noise(
        ray*0.11,veil*0.7,organism.phase
      )<ease(organism.deathAge/SETTINGS.deathFrames)) continue;

      tips.moveTo(previous.x+0.7,previous.y);
      tips.arc(previous.x,previous.y,0.7+(ray%3)*0.3,0,p.TWO_PI);

      if (branchProgress<=0) continue;

      const ends=[];
      const branchAllowed=[true];

      // Reuse the same noise test for each branching level.
      for (let level=1;level<=3;level++) {
        branchAllowed[level]=p.noise(
          ray*0.13,veil,organism.phase+level
        )<=organism.genes.branches;
      }

      for (const [parent,turn,size,level] of
        branchTrees[veil*SETTINGS.rays+ray]) {

        if (!branchAllowed[level]) {
          ends.push(null);
          continue;
        }

        const origin=parent<0 ?
          [previous.x,previous.y,tipHeading] : ends[parent];

        if (!origin) {
          ends.push(null);
          continue;
        }

        const angle=origin[2]+turn+
          SETTINGS.billow*Math.cos(frame*0.05-ray*0.06);
        const distance=SETTINGS.branchingLength*
          length*size*branchProgress;

        const x=origin[0]+Math.cos(angle)*distance;
        const y=origin[1]+Math.sin(angle)*distance;
        branches.moveTo(origin[0],origin[1]);
        branches.lineTo(x,y);
        ends.push([x,y,angle]);
      }
    }

    // Render many strands together in seven colour groups.
    context.lineWidth=SETTINGS.sheetWidth*canvasSize/900;
    for (let band=0;band<7;band++) {
      context.strokeStyle=rgba(
        organism.bands[band],SETTINGS.sheetAlpha*opacity
      );
      context.stroke(paths[band]);
    }

    context.lineWidth=0.9;
    for (let band=0;band<7;band++) {
      context.strokeStyle=rgba(
        organism.bands[band],
        SETTINGS.strandAlpha*(1.3-0.6*band/7)*opacity
      );
      context.stroke(paths[band]);
    }

    context.lineWidth=0.65;
    context.strokeStyle=rgba(
      organism.bands[6],SETTINGS.strandAlpha*0.38*opacity
    );
    context.stroke(branches);

    context.fillStyle=rgba(
      organism.bands[6],
      SETTINGS.tipAlpha*opacity*(1+organism.flash)
    );
    context.fill(tips);
  }

  function drawOrganisms() {
    for (const organism of colony) {
      const deathFade=organism.dying?
        1-ease(organism.deathAge/SETTINGS.deathFrames):1;
      const alpha=(0.17+0.83*ease(organism.energy/0.4))*deathFade;

      const glowRadius=canvasSize*0.025;
      const glow=context.createRadialGradient(
        organism.x,organism.y,0,
        organism.x,organism.y,glowRadius
      );

      glow.addColorStop(0,rgba(organism.bands[3],0.24*alpha));
      glow.addColorStop(1,rgba(organism.bands[3],0));
      context.fillStyle=glow;
      context.fillRect(
        organism.x-glowRadius,organism.y-glowRadius,
        glowRadius*2,glowRadius*2
      );

      drawCells(organism,alpha);
      for (let veil=SETTINGS.veils-1;veil>=0;veil--) {
        drawVeil(organism,veil,alpha);
      }
    }
  }

  function drawWorms() {
    context.lineWidth=1.2;
    for (const worm of worms) {
      context.beginPath();
      for (let i=0;i<9;i++) {
        const t=i/8,back=t*17;
        const wiggle=Math.sin(frame*0.13+worm.phase-i*0.7)*2.3*t;
        const x=worm.x-Math.cos(worm.heading)*back-
          Math.sin(worm.heading)*wiggle;
        const y=worm.y-Math.sin(worm.heading)*back+
          Math.cos(worm.heading)*wiggle;

        if (i===0) context.moveTo(x,y);
        else context.lineTo(x,y);
      }
      context.strokeStyle=rgba(COLOURS.WHITE,0.75);
      context.stroke();
    }
  }

  function drawParticles() {
    for (const particle of particles) {
      context.fillStyle=rgba(
        particle.colour,0.60*(1-particle.age/particle.life)
      );
      context.beginPath();
      context.arc(
        particle.x,particle.y,particle.size,0,p.TWO_PI
      );
      context.fill();
    }
  }

  // INTERFACE: show metadata only when hovering over an organism.
  
function drawHoverInfo() {
  let selected=null,closest=Infinity;

  for (const organism of colony) {
    if (organism.dying) continue;
    const distance=Math.hypot(p.mouseX-organism.x,p.mouseY-organism.y);
    const range=Math.max(24,visibleRadius(organism)*0.85);

    if (distance<range && distance<closest) {
      selected=organism;
      closest=distance;
    }
  }
  if (!selected) return;

  const x=selected.x,y=selected.y;
  const right=x<p.width/2;
  const labelX=p.constrain(x+(right?45:-140),10,p.width-145);
  const labelY=p.constrain(y-75,10,p.height-45);
  const name=PALETTES[selected.paletteIndex][0]+'-'+
    String(selected.id+1).padStart(3,'0');

  p.push();
  p.stroke(255,170);
  p.strokeWeight(0.7);
  p.noFill();

  // Fine connector line.
  p.line(x,y,labelX+(right?0:125),labelY+10);

  // Tracking corners around the organism's centre.
  const r=12,s=5;
  for (const dx of [-1,1]) {
    for (const dy of [-1,1]) {
      const cx=x+dx*r,cy=y+dy*r;
      p.line(cx,cy,cx-dx*s,cy);
      p.line(cx,cy,cx,cy-dy*s);
    }
  }

  p.noStroke();
  p.fill(255);
  p.textFont('monospace');
  p.textAlign(p.LEFT,p.TOP);
  p.textSize(11);
  p.text(name,labelX,labelY);
  p.textSize(9);
  p.text(
    `E ${Math.round(selected.energy*100)}%  G ${Math.round(selected.growth*100)}%`,
    labelX,labelY+16
  );
  p.pop();
}

  function drawIntro() {
    p.background('#000000');
    p.push();

    const cx=p.width/2,cy=p.height/2;
    p.textFont('monospace');
    p.textAlign(p.CENTER,p.CENTER);
    p.noStroke();
    p.fill(255);

    p.textSize(14);
    p.text('VEIL COLONY',cx,cy-125);
    p.textSize(11);
    p.text('PROCEDURAL GROWTH ORGANISMS',cx,cy-66);
    p.text('A SMALL ARTIFICIAL ECOSYSTEM SHAPED BY',cx,cy-26);
    p.text('FOOD / GROWTH / ATTRACTION / DECAY',cx,cy-8);
    p.textSize(10);
    p.text("AFTER D’ARCY THOMPSON",cx,cy+41);
    p.text('ON GROWTH AND FORM  /  1917',cx,cy+58);

    p.stroke(255);
    p.strokeWeight(0.6);
    p.line(cx-65,cy+96,cx+65,cy+96);
    p.noStroke();
    p.textSize(11);
    p.text('CONTINUE  →',cx,cy+125);

    const hover=Math.abs(p.mouseX-cx)<100 &&
      Math.abs(p.mouseY-cy-125)<24;

    if (hover) {
      p.stroke(255);
      p.line(cx-45,cy+138,cx+45,cy+138);
    }
    p.cursor(hover?p.HAND:p.ARROW);
    p.pop();
  }

  function playChime(volume) {
    if (!audio) return;

    const now=audio.currentTime;
    const envelope=audio.createGain();
    envelope.gain.setValueAtTime(0.001,now);
    envelope.gain.linearRampToValueAtTime(0.04*volume,now+0.02);
    envelope.gain.exponentialRampToValueAtTime(0.0001,now+1.6);
    envelope.connect(audio.destination);

    let remaining=2;
    for (const multiple of [1,PHI]) {
      const oscillator=audio.createOscillator();
      const level=audio.createGain();

      oscillator.frequency.value=220*multiple*
        Math.pow(2,NOTES[noteIndex%NOTES.length]/12);
      level.gain.value=multiple===1?1:0.25;

      oscillator.connect(level);
      level.connect(envelope);
      oscillator.start(now);
      oscillator.stop(now+1.6);

      oscillator.onended=()=>{
        oscillator.disconnect();
        level.disconnect();
        if (--remaining===0) envelope.disconnect();
      };
    }
    noteIndex++;
  }

  // MAIN LOOP AND CONTROLS
  p.draw=()=>{
    if (showingIntro) {drawIntro();return;}

    frame++;
    p.background('#000000');

    updateWormsAndFeeding();
    moveOrganisms();
    separateOrganisms();
    reproduce();
    updateParticles();

    drawWorms();
    drawOrganisms();
    drawParticles();
    drawHoverInfo();
  };

  p.mousePressed=()=>{
    if (showingIntro) {
      const withinX=Math.abs(p.mouseX-p.width/2)<100;
      const withinY=Math.abs(p.mouseY-(p.height/2+125))<24;

      if (withinX&&withinY) {
        showingIntro=false;
        p.cursor(p.ARROW);
      }
      return false;
    }

    if (!audio) {
      audio=new (window.AudioContext||window.webkitAudioContext)();
    }
    if (audio.state==='suspended') audio.resume();

    for (let i=0;i<SETTINGS.foodPerClick &&
        worms.length<SETTINGS.maxWorms;i++) {
      worms.push({
        x:p.mouseX+p.random(-15,15),
        y:p.mouseY+p.random(-15,15),
        heading:p.random(p.TWO_PI),
        phase:p.random(p.TWO_PI),
        speed:p.random(0.3,SETTINGS.wormSpeed)
      });
    }
    return false;
  };

  p.keyPressed=()=>{
    if (showingIntro && (p.key==='Enter'||p.key===' ')) {
      showingIntro=false;
      return false;
    }
    if (p.key==='r'||p.key==='R') {
      restart();
      showingIntro=true;
    }
  };

  p.windowResized=()=>{
    p.resizeCanvas(p.windowWidth,p.windowHeight);
    canvasSize=Math.min(p.width,p.height);
    restart();
  };
});
