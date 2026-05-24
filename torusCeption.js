function windowResized() {
    resizeCanvas(windowWidth, windowHeight);
}

function setup() {
    createCanvas(windowWidth, windowHeight, WEBGL);
}

async function drawTorus(direction) {
    switch (direction.toLowerCase()) {
        case 'l':
            rotateY(radians(frameCount * (speed * -1)));
            break;

        case 'r':
            rotateY(radians(frameCount * (speed)));
            break;

        case 'u':
            rotateX(radians(frameCount * (speed)));
            break;

        case 'd':
            rotateX(radians(frameCount * (speed * -1)));
            break;

        case 'ul':
        case 'lu':
            rotateY(radians(frameCount * (speed * -1)));
            rotateX(radians(frameCount * (speed)));
            break;

        case 'dl':
        case 'ld':
            rotateY(radians(frameCount * (speed * -1)));
            rotateX(radians(frameCount * (speed * -1)));
            break;

        case 'ur':
        case 'ru':
            rotateY(radians(frameCount * (speed)));
            rotateX(radians(frameCount * (speed)));
            break;

        case 'dr':
        case 'rd':
            rotateY(radians(frameCount * (speed)));
            rotateX(radians(frameCount * (speed * -1)));
            break;

        default:
            rotateZ(radians(frameCount * (speed)));
            break;
    }

    // box(300, 300, 300, 3, 3);
    torus(200, 70, 24, 16, 20)
}

let scale;
let speed = 1;
let colorSpeed = .01;

async function draw() {
    background(0);

    stroke(map(sin(frameCount * colorSpeed), -1, 1, 0, 255)
        , map(cos(frameCount * colorSpeed), -1, 1, 0, 255)
        , map(sin(frameCount * colorSpeed + 600), -1, 1, 0, 255));

    strokeWeight(1);

    noFill();

    scale = map(sin(frameCount * 0.03), -1, 1, -250, 250);

    await drawTorus('center');
    await resetMatrix();

    translate(scale, 0, 0);
    await drawTorus('d');
    await resetMatrix();

    translate(0, scale, 0);
    await drawTorus('l');
    await resetMatrix();

    translate(-scale, 0, 0);
    await drawTorus('u');
    await resetMatrix();

    translate(0, -scale, 0);
    await drawTorus('r');
    await resetMatrix();
}
