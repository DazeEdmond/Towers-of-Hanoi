let labels = ["Source","Auxiliar","Destiny"];
let towers;
let src,aux,dest;
let totalMoves = 0;
let actualMove = 0;
let action = "None";

let towerWidth;
let towerHeight;
let colors;

function setup() {
    let c = createCanvas(800, 600);
    frameRate(60)
    // If you resize the browser window you will need to reload the page to 
    // reposition the slider correctly
    let x = c.position().x;
    let y = c.position().y;

    // Sliders to change the amount of disks and the actions per second value
    sliderN = createSlider(1,64,3,1);
    sliderN.position(x+10,y+30);
    sliderN.size(100);
    sliderFrameRate = createSlider(0,59,0,1);
    sliderFrameRate.position(x+10,y+50);
    sliderFrameRate.size(100);
    
    // Buttons to change values or modify the simulation
    let setValsBTN = createButton('Set values');
    setValsBTN.position(x+10, y+80);
    setValsBTN.mousePressed(setValues);

    let startBTN = createButton('Start');
    startBTN.position(x+10, y+110);
    startBTN.mousePressed(start);

    setValues();
}

function draw() {
    background(0,0,0);

    // Every k frames make a move to make de action visible
    if(frameCount%(60-sliderFrameRate.value()) == 0){
        if(actualMove != 0 && actualMove <= totalMoves){
            nextStep();
            actualMove++;
        }
    }

    // Draw the disk and the towers
    let ypos = 0;

    // Go through all the towers and draw their disks
    for(let t=0;t<3;t++){
        ypos = 0;
        fill(255);
        rect(10+t*300, 500, 190, 25);

        for(let d of towers[t]){
            fill(colors[d]);
            rect(100+t*300-(d*towerWidth)/2, 500-towerHeight-ypos, towerWidth*d, towerHeight,3);
            ypos += towerHeight;
        }
    }

    // Tower Labels
    fill(0)
    text("Source Tower", 68, 517);
    text("Auxiliar Tower", 368, 517);
    text("Destiny Tower", 669, 517);

    // Label background
    fill(100,0,0)
    rect(2,2,250,150,3);
    fill(0,100,100)
    rect(272,2,250,150,3);
    fill(0,0,100)
    rect(542,2,250,150,3);

    // Write labels
    fill(255);
    text("Sliders", 110, 22);
    text("Disks: "+str(sliderN.value()), 120, 42);
    text(""+str((sliderFrameRate.value()+1)/2) + " steps per second", 120, 62);

    text("Actual values", 360, 22);
    text("Minimum amount of steps: "+str(totalMoves), 300, 42);
    text("Step: "+str(max(0,actualMove-1)), 300, 62);

    text("Actions", 650, 22);
    text(action, 580, 42);
}

function towersOfHanoi(n){
    // Minimum number of moves (2^n) - 1
    totalMoves = (1 << n) - 1;

    // Draw size (adjusts the size of all disks so that they fit within a 150x300 space)
    towerWidth = 150/n;
    towerHeight = 300/n;

    // Initialize values
    towers = [[],[],[]];
    colors = {};
    actualMove = 1;

    // flip the dest and aux tower if n is even
    if(n%2===0){
        src=0,aux=2,dest=1;
    }else{
        src=0,aux=1,dest=2;
    }

    // initialize the values ​​for the source tower
    // initialize disk colors
    for(let i = n;i>0;i--){towers[src].push(i);
        colors[i] = color(random(20,255),random(20,255),random(20,255));
    }
}

function nextStep(){
    // If the actual step is equal to the 3rd tower
    if(actualMove%3===0){
        moveDisk(aux,dest);
    }else 
    // If the actual step is equal to the 1st tower
    if(actualMove%3===1){
        moveDisk(src,dest);
    }else
    // If the actual step is equal to the 2nd tower
    {   
        moveDisk(src,aux);
    }
}

function moveDisk(a,b){
    /* IF
        tower B is empty
        OR
            tower A is not empty
            AND
            The last value of tower B is bigger than the last value of tower A  
    */
    if(towers[b].length === 0 || (towers[a].length > 0 && towers[a][towers[a].length-1] < towers[b][towers[b].length-1])){
        //console.log(`Move disk ${towers[a][towers[a].length-1]} from tower ${labels[a]} to tower ${labels[b]}`);
        action = `Tower ${labels[a]} to tower ${labels[b]}`;
        // Push the last element of the tower A into the tower B
        towers[b].push(towers[a].pop());
    }else{
        // Else move the disk from tower B to tower A
        moveDisk(b,a);
    }
}

function setValues(){
    // Disks
    let n = sliderN.value();
    // Minimum number of moves (2^n) - 1
    totalMoves = (1 << n) - 1;

    // Draw size (adjusts the size of all disks so that they fit within a 150x300 space)
    towerWidth = 150/n;
    towerHeight = 300/n;

    // Initialize values
    towers = [[],[],[]];
    colors = {};
    actualMove = 0;
    action = "None";


    // flip the dest and aux tower if n is even
    if(n%2===0){
        src=0,aux=2,dest=1;
    }else{
        src=0,aux=1,dest=2;
    }

    // initialize the values ​​for the source tower
    // initialize disk colors
    for(let i = n;i>0;i--){towers[src].push(i);
        colors[i] = color(random(20,255),random(20,255),random(20,255));
    }
}

function start(){
    if(actualMove == 0) actualMove = 1;
}