let labels = ["Source","Auxiliar","Destiny"];
let towers;
let src,aux,dest;
let totalMoves = 0;
let actualMove = 0;

let towerSize = 500;

function setup() {
    createCanvas(800, 600);
    towersOfHanoi(3);
}

function draw() {
    background(0,0,0);

    //Every 50 frames make a move to make de action visible
    if(frameCount%20 == 0){
        if(actualMove != 0 && actualMove <= totalMoves){
            nextStep();
            actualMove = (actualMove+1)%(totalMoves+1);
        }
    }

    //Draw the disk and the towers
    fill(255,0,0);
    let ypos = 0;

    fill(0,0,255);
    for(let t=0;t<3;t++){
        ypos = 0;
        for(let d of towers[t]){
            rect(t*200+100-(d/2)*(towerSize/10), 500-ypos, d*towerSize/10, towerSize/10)
            ypos += towerSize/10;
        }
    }
}

function towersOfHanoi(n){
    // Minimum number of moves (2^n) - 1
    totalMoves = (1 << n) - 1;

    // Initialize values
    towers = [[],[],[]]
    actualMove = 1;

    // flip the dest and aux tower if n is even
    if(n%2===0){
        src=0,aux=2,dest=1;
    }else{
        src=0,aux=1,dest=2;
    }

    // initialize the values ​​for the source tower
    for(let i = n;i>0;i--){towers[src].push(i);}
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
        console.log(`Move disk ${towers[a][towers[a].length-1]} from tower ${labels[a]} to tower ${labels[b]}`);
        //Push the last element of the tower A into the tower B
        towers[b].push(towers[a].pop());
    }else{
        // Else move the disk from tower B to tower A
        moveDisk(b,a);
    }
}